// Export the outreach pipeline for the new operations backend.
//
// Why this exists: the ops backend at ~/projects/creative-current-ops becomes
// the system of record for prospects, outreach and money. This app keeps the
// public site and the client portal. This script hands the pipeline over
// without touching a single row -- it only reads.
//
// What it writes: ops-export.json in the project root, containing every
// prospect with its draft, reply and call history, plus the outreach entries
// from email_log so the send history survives the move.
//
// Usage:
//   npx tsx scripts/export-for-ops.ts
//
// Then, in the ops backend:
//   npx tsx src/db/import-crm.ts ../../Downloads/thecreativecurrent/ops-export.json
//
// Reads POSTGRES_URL_NON_POOLING (or POSTGRES_URL) from the environment, or
// from .env.local in the project root if not already set.

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postgres from "postgres";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

// ---------------------------------------------------------------- env
if (!process.env.POSTGRES_URL_NON_POOLING && !process.env.POSTGRES_URL) {
  const envPath = path.join(ROOT, ".env.local");
  if (existsSync(envPath)) {
    for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m) process.env[m[1]] ??= m[2].replace(/^["']|["']$/g, "");
    }
  }
}

const url = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL;
if (!url) {
  console.error("POSTGRES_URL_NON_POOLING is not set, and .env.local has no value for it.");
  process.exit(1);
}

const sql = postgres(url, { max: 1, prepare: false });

async function main() {
  console.log("Reading the pipeline (nothing is written to the database)…");

  const prospects = await sql`
    select
      id, business_name, category, phone, email, address, maps_url, place_id,
      source, status, draft_subject, draft_body, notes, sent_at, created_at,
      website, page_speed_score, reason, email_defect, followed_up_at,
      call_notes, last_called_at, call_attempts, reply_body, reply_received_at,
      reply_message_id, ai_suggested_reply, reply_sent_at, interested
    from prospects
    order by id
  `;

  const emailLog = await sql`
    select id, recipient, subject, type, status, error, prospect_id, created_at
    from email_log
    where type = 'outreach'
    order by id
  `;

  const byStatus: Record<string, number> = {};
  for (const p of prospects) byStatus[p.status] = (byStatus[p.status] ?? 0) + 1;

  const payload = {
    exportedAt: new Date().toISOString(),
    source: "thecreativecurrent CRM",
    counts: {
      prospects: prospects.length,
      outreachEmails: emailLog.length,
      byStatus,
    },
    prospects,
    emailLog,
  };

  const out = path.join(ROOT, "ops-export.json");
  writeFileSync(out, JSON.stringify(payload, null, 2));

  console.log(`\nWrote ${out}`);
  console.log(`  ${prospects.length} prospects`);
  for (const [status, count] of Object.entries(byStatus).sort((a, b) => b[1] - a[1])) {
    console.log(`    ${status.padEnd(9)} ${count}`);
  }
  console.log(`  ${emailLog.length} outreach emails in the send log`);
  console.log("\nNothing in this database was changed.");

  await sql.end();
}

main().catch(async (err) => {
  console.error(err);
  await sql.end().catch(() => {});
  process.exit(1);
});
