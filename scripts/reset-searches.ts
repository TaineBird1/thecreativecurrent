// STATUS: NOT RUN -- deliberately. Decided 14 Aug 2026.
//
// saved_searches was found to be EMPTY, so the daily discovery cron has never
// actually done anything. Committing this would switch it on for the first
// time (48 Places calls per run + details + PageSpeed), for a job that cannot
// return room counts -- the one field that qualifies a property in this niche.
// SA-Venues publishes rooms and rates and is the better source. Discovery stays
// off; this script is kept as the ready-made switch if that changes.
//
// The price_level filter noted at the bottom was also reviewed and deliberately
// left in place.
//
// Repoint automated discovery at the guest house niche.
//
// saved_searches is a list of (category, location) pairs. The daily cron in
// api/outreach-run.ts runs every one of them through Google Places and adds
// any qualifying result to the prospects board. Left alone, it refills the
// board with the old model's categories -- coffee shops, bakeries,
// electricians, pre-schools -- which is exactly what reset-prospects.ts
// just cleared out.
//
// Usage:
//   npx tsx scripts/reset-searches.ts               # dry run, prints the plan
//   npx tsx scripts/reset-searches.ts --commit      # actually writes
//
// READ THIS BEFORE RUNNING -- two real limits on what this can do:
//
// 1. Google Places does not return room counts. The 6-20 room band is the
//    single most important qualifier in this niche and Places structurally
//    cannot supply it. So discovery produces CANDIDATES, not qualified leads.
//    Room count still has to come from SA-Venues, the property's own listing,
//    or the prospect-finder agent. Treat anything this job creates as unranked
//    until someone checks the rooms.
//
// 2. api/_lib/placesDiscovery.ts excludes price_level 3 and 4 ("Expensive"
//    and "Very Expensive") as a middle-class proxy. That filter was written
//    for the old model and is actively wrong here: an expensive guest house
//    has a BIGGER commission pool and is a BETTER prospect. Sandals Guest
//    House at R3,000/night is the strongest lead on the current list and is
//    exactly the kind of property that filter would drop. See the note at the
//    end of this file for the one-line change -- it is a deliberate decision,
//    not something this script makes for you.

import path from "node:path";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import postgres from "postgres";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const COMMIT = process.argv.includes("--commit");

if (!process.env.POSTGRES_URL_NON_POOLING) {
  const envPath = path.join(ROOT, ".env.local");
  if (existsSync(envPath)) {
    for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!m) continue;
      if (process.env[m[1]]) continue;
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
}
const CONN = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL;
if (!CONN) {
  console.error("POSTGRES_URL_NON_POOLING is not set, and .env.local didn't supply it.");
  process.exit(1);
}

// Google Places text search matches on these strings literally, so keep them
// as a guest would phrase them. "guesthouse" and "guest house" return
// meaningfully different result sets in South Africa -- both are included.
const CATEGORIES = ["guest house", "guesthouse", "bed and breakfast", "lodge"];

// KZN first, weighted to where the qualifying properties on the current list
// actually are. Trim this list if the daily Places quota gets tight -- every
// (category, location) pair is a separate API call each run.
const LOCATIONS = [
  "Umhlanga Rocks", "Ballito", "Durban North", "Morningside Durban",
  "Berea Durban", "Glenwood Durban", "Westville", "Hillcrest",
  "Amanzimtoti", "Bluff Durban", "La Lucia", "Umdloti",
];

const sql = postgres(CONN, { prepare: false });

try {
  const existing = await sql`SELECT category, location FROM saved_searches ORDER BY category, location`;

  console.log(`\nCurrent saved searches: ${existing.length}`);
  const byCat = existing.reduce<Record<string, number>>((a, r) => {
    a[String(r.category)] = (a[String(r.category)] || 0) + 1; return a;
  }, {});
  for (const [c, n] of Object.entries(byCat).sort((a, b) => b[1] - a[1])) {
    console.log(`  ${c.padEnd(24)} ${n} location${n === 1 ? "" : "s"}`);
  }

  const pairs = CATEGORIES.flatMap((c) => LOCATIONS.map((l) => ({ category: c, location: l })));
  console.log(`\nIncoming: ${pairs.length} searches (${CATEGORIES.length} categories x ${LOCATIONS.length} locations)`);
  console.log(`  categories: ${CATEGORIES.join(", ")}`);
  console.log(`  locations:  ${LOCATIONS.join(", ")}`);
  console.log(`\n  ${pairs.length} Places API calls per scheduled run. Trim LOCATIONS if that's too many.`);

  if (!COMMIT) {
    console.log(`\nDRY RUN. Nothing was changed.`);
    console.log(`Re-run with --commit to replace ${existing.length} searches with ${pairs.length}.`);
    await sql.end();
    process.exit(0);
  }

  await sql.begin(async (tx) => {
    await tx`DELETE FROM saved_searches`;
    for (const p of pairs) {
      await tx`INSERT INTO saved_searches (category, location)
               VALUES (${p.category}, ${p.location})
               ON CONFLICT (category, location) DO NOTHING`;
    }
  });

  const [{ n }] = await sql`SELECT count(*)::int AS n FROM saved_searches`;
  console.log(`\nDone. saved_searches now holds ${n} rows.`);
  console.log(`\nReminder: results still need a room-count check before they're real leads.`);
} catch (err) {
  console.error("\nFailed -- nothing was committed (the writes run in a transaction).");
  console.error(err);
  process.exitCode = 1;
} finally {
  await sql.end();
}

// ---------------------------------------------------------------------------
// The price_level change, if you decide to make it.
//
// In api/_lib/placesDiscovery.ts:
//
//     const EXCLUDED_PRICE_LEVELS = [3, 4];
//
// becomes:
//
//     const EXCLUDED_PRICE_LEVELS: number[] = [];
//
// Why: that filter encodes "middle class = affordable", which was right when
// the customer was a plumber and wrong now. In this niche the property's rate
// IS the commission pool -- higher rate, more commission, better prospect. The
// filter's own comment says price_level is mostly null for service trades, so
// removing it barely changes anything for old categories, but it stops
// silently dropping the best guest houses.
//
// Trade-off: you will also start seeing genuine luxury lodges that are out of
// band on rooms or already have an agency. The room-count check catches those.
// ---------------------------------------------------------------------------
