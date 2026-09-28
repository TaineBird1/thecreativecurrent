// Reset the outreach pipeline: clear every existing prospect and load the
// qualified guest house list in its place.
//
// Why this exists: the pipeline was built for the old model -- any small
// business in Durban with no website, found via the Places API. The business
// moved to a single niche: owner-run guest houses, B&Bs and small lodges in
// the 6-20 room band, sold on clawing back OTA commission. The old rows are
// not re-targetable -- a coffee shop has no commission pool -- so they go.
//
// What it does, in order:
//   1. Writes every current prospect to a timestamped CSV backup. Always.
//   2. Unlinks email_log rows from the prospects they point at. email_log has
//      a FK to prospects with no ON DELETE rule, so a straight delete fails.
//      Setting prospect_id NULL keeps the send history (recipient, subject,
//      status, date) while releasing the reference.
//   3. Deletes every row in prospects.
//   4. Inserts the guest houses from scripts/guesthouse-prospects.json.
//
// Usage:
//   npx tsx scripts/reset-prospects.ts               # dry run, prints the plan
//   npx tsx scripts/reset-prospects.ts --commit      # actually writes
//
// Requires POSTGRES_URL_NON_POOLING. Read from the environment, or from
// .env.local in the project root if not already set.

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postgres from "postgres";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const COMMIT = process.argv.includes("--commit");

// ---------------------------------------------------------------- env
if (!process.env.POSTGRES_URL_NON_POOLING) {
  const envPath = path.join(ROOT, ".env.local");
  if (existsSync(envPath)) {
    for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!m) continue;
      const [, k, rawV] = m;
      if (process.env[k]) continue;
      process.env[k] = rawV.replace(/^["']|["']$/g, "");
    }
  }
}
const CONN = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL;
if (!CONN) {
  console.error("POSTGRES_URL_NON_POOLING is not set, and .env.local didn't supply it.");
  process.exit(1);
}

// ---------------------------------------------------------------- data
const dataPath = path.join(__dirname, "guesthouse-prospects.json");
if (!existsSync(dataPath)) {
  console.error(`Missing ${dataPath}`);
  process.exit(1);
}
type Row = {
  business_name: string; category: string; address: string;
  source: string; status: string; reason: string; notes: string;
  _rooms: number; _comm: number; _tier: string; _fee: number; _vr: number; _grade: string;
};
const incoming: Row[] = JSON.parse(readFileSync(dataPath, "utf8"));

const csvCell = (v: unknown) => {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const sql = postgres(CONN, { prepare: false });

try {
  // ------------------------------------------------------------ inspect
  const existing = await sql`SELECT * FROM prospects ORDER BY id`;
  const byStatus = await sql`
    SELECT status, count(*)::int AS n FROM prospects GROUP BY status ORDER BY n DESC`;
  const linkedLogs = await sql`
    SELECT count(*)::int AS n FROM email_log WHERE prospect_id IS NOT NULL`;

  console.log(`\nCurrent pipeline: ${existing.length} prospects`);
  for (const r of byStatus) console.log(`  ${String(r.status).padEnd(10)} ${r.n}`);
  console.log(`\nemail_log rows linked to a prospect: ${linkedLogs[0].n}`);
  console.log(`  -> these keep their recipient/subject/status/date, but lose the prospect link.`);

  // ------------------------------------------------------------ backup
  if (existing.length) {
    const cols = Object.keys(existing[0]);
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
    const backupPath = path.join(ROOT, `prospects-backup-${stamp}.csv`);
    const csv = [
      cols.join(","),
      ...existing.map((r) => cols.map((c) => csvCell((r as Record<string, unknown>)[c])).join(",")),
    ].join("\n");
    writeFileSync(backupPath, csv, "utf8");
    console.log(`\nBackup written: ${backupPath}`);
  } else {
    console.log("\nNothing to back up -- prospects is already empty.");
  }

  // ------------------------------------------------------------ plan
  const grades = incoming.reduce<Record<string, number>>((a, r) => {
    a[r._grade] = (a[r._grade] || 0) + 1; return a;
  }, {});
  const underRatio = incoming.filter((r) => r._vr < 2).length;

  console.log(`\nIncoming: ${incoming.length} guest houses (6-20 rooms)`);
  console.log(`  grades: ${Object.entries(grades).sort().map(([g, n]) => `${g}=${n}`).join("  ")}`);
  console.log(`  below the 2.0x value ratio at the recommended tier: ${underRatio}`);
  console.log(`  top 3 by estimated commission:`);
  for (const r of incoming.slice(0, 3)) {
    console.log(`    ${r.business_name} -- ${r._rooms} rooms, ~R${r._comm.toLocaleString()}/mo, ${r._tier}`);
  }

  if (!COMMIT) {
    console.log(`\nDRY RUN. Nothing was changed.`);
    console.log(`Re-run with --commit to delete ${existing.length} prospects and insert ${incoming.length}.`);
    await sql.end();
    process.exit(0);
  }

  // ------------------------------------------------------------ write
  await sql.begin(async (tx) => {
    await tx`UPDATE email_log SET prospect_id = NULL WHERE prospect_id IS NOT NULL`;
    await tx`DELETE FROM prospects`;
    for (const r of incoming) {
      await tx`
        INSERT INTO prospects
          (business_name, category, address, source, status, reason, notes)
        VALUES
          (${r.business_name}, ${r.category}, ${r.address},
           ${r.source}, ${r.status}, ${r.reason}, ${r.notes})`;
    }
  });

  const [{ n: finalCount }] = await sql`SELECT count(*)::int AS n FROM prospects`;
  console.log(`\nDone. prospects now holds ${finalCount} rows, all status 'new'.`);
  console.log(`Reload the pipeline board to see them.`);
} catch (err) {
  console.error("\nFailed -- nothing was committed (the writes run in a transaction).");
  console.error(err);
  process.exitCode = 1;
} finally {
  await sql.end();
}
