// Backfill rooms / sleeps / nightly_rate onto the guest houses already loaded
// by reset-prospects.ts.
//
// reset-prospects.ts put those figures in the `notes` text blob because the
// columns didn't exist yet. They do now (see sql/schema.sql), so this lifts
// them into real fields where the board can sort and score on them. Matches
// on business_name, which is unique across the loaded set.
//
// Run the schema first:
//   node scripts/run-schema.mjs
//
// Then:
//   npx tsx scripts/backfill-guesthouse-fields.ts             # dry run
//   npx tsx scripts/backfill-guesthouse-fields.ts --commit    # writes
//
// Safe to re-run: it only sets the three columns, keyed on name.

import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postgres from "postgres";
import { guesthouseEconomics, formatRand, formatRatio, ASSUMPTIONS } from "../src/lib/guesthouse.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const COMMIT = process.argv.includes("--commit");

if (!process.env.POSTGRES_URL_NON_POOLING) {
  const envPath = path.join(ROOT, ".env.local");
  if (existsSync(envPath)) {
    for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!m || process.env[m[1]]) continue;
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
}
const CONN = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL;
if (!CONN) {
  console.error("POSTGRES_URL_NON_POOLING is not set, and .env.local didn't supply it.");
  process.exit(1);
}

type Row = {
  business_name: string; area: string;
  rooms: number; sleeps: number; nightly_rate: number | null;
};
const rows: Row[] = JSON.parse(
  readFileSync(path.join(__dirname, "guesthouse-prospects.json"), "utf8"),
);

const sql = postgres(CONN, { prepare: false });

try {
  const cols = await sql`
    SELECT column_name FROM information_schema.columns
    WHERE table_name = 'prospects' AND column_name IN ('rooms','sleeps','nightly_rate')`;
  if (cols.length < 3) {
    console.error(`\nThe rooms/sleeps/nightly_rate columns don't exist yet (found ${cols.length} of 3).`);
    console.error(`Run:  node scripts/run-schema.mjs`);
    await sql.end();
    process.exit(1);
  }

  const existing = await sql<{ id: number; business_name: string }[]>`
    SELECT id, business_name FROM prospects`;
  const byName = new Map(existing.map((p) => [p.business_name.toLowerCase(), p.id]));

  const matched = rows.filter((r) => byName.has(r.business_name.toLowerCase()));
  const missing = rows.filter((r) => !byName.has(r.business_name.toLowerCase()));

  console.log(`\n${matched.length} of ${rows.length} guest houses matched a prospect by name.`);
  if (missing.length) {
    console.log(`Not found in the database (skipped):`);
    for (const m of missing) console.log(`  - ${m.business_name}`);
  }

  const noRate = matched.filter((r) => !r.nightly_rate);
  if (noRate.length) {
    console.log(`\n${noRate.length} matched with no advertised rate -- rooms will be set, rate left null:`);
    for (const m of noRate) console.log(`  - ${m.business_name} (${m.rooms} rooms)`);
  }

  const scored = matched
    .map((r) => ({ r, e: guesthouseEconomics(r.rooms, r.nightly_rate) }))
    .filter((x) => x.e !== null) as { r: Row; e: NonNullable<ReturnType<typeof guesthouseEconomics>> }[];
  const below = scored.filter((x) => !x.e.clearsMinRatio);

  console.log(`\nOnce backfilled, computed live from src/lib/guesthouse.ts:`);
  console.log(`  scoreable: ${scored.length}`);
  console.log(`  grades: A=${scored.filter((x) => x.e.grade === "A").length}  B=${scored.filter((x) => x.e.grade === "B").length}  C=${scored.filter((x) => x.e.grade === "C").length}`);
  console.log(`  below the ${ASSUMPTIONS.minValueRatio}x floor: ${below.length}`);
  console.log(`\n  top 3 by estimated commission:`);
  for (const { r, e } of [...scored].sort((a, b) => b.e.commissionPerMonth - a.e.commissionPerMonth).slice(0, 3)) {
    console.log(`    ${r.business_name.padEnd(34)} ${String(r.rooms).padStart(2)} rms  ${formatRand(e.commissionPerMonth).padStart(8)}/mo  ${e.tier?.name}  ${e.valueRatio ? formatRatio(e.valueRatio) : "-"}`);
  }

  if (!COMMIT) {
    console.log(`\nDRY RUN. Nothing was changed.`);
    console.log(`Re-run with --commit to backfill ${matched.length} rows.`);
    await sql.end();
    process.exit(0);
  }

  await sql.begin(async (tx) => {
    for (const r of matched) {
      await tx`
        UPDATE prospects
        SET rooms = ${r.rooms}, sleeps = ${r.sleeps}, nightly_rate = ${r.nightly_rate}
        WHERE id = ${byName.get(r.business_name.toLowerCase())!}`;
    }
  });

  const [{ n }] = await sql<{ n: number }[]>`
    SELECT count(*)::int AS n FROM prospects WHERE rooms IS NOT NULL`;
  console.log(`\nDone. ${n} prospects now carry a room count.`);
  console.log(`Reload the pipeline board -- every card should show rooms, commission, tier and ratio.`);
} catch (err) {
  console.error("\nFailed -- nothing was committed (the writes run in a transaction).");
  console.error(err);
  process.exitCode = 1;
} finally {
  await sql.end();
}
