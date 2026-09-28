import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import postgres from "postgres";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Load .env.local when the variable is not already in the environment.
// Without this, postgres() gets undefined and silently falls back to
// localhost:5432 -- which fails with ECONNREFUSED and looks like Supabase
// is down rather than like a missing environment variable.
if (!process.env.POSTGRES_URL_NON_POOLING) {
  const envPath = path.join(__dirname, "..", ".env.local");
  if (existsSync(envPath)) {
    for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!m || process.env[m[1]]) continue;
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
}
if (!process.env.POSTGRES_URL_NON_POOLING) {
  console.error("POSTGRES_URL_NON_POOLING is not set, and .env.local did not supply it.");
  process.exit(1);
}

const sql = postgres(process.env.POSTGRES_URL_NON_POOLING, { prepare: false });

const schema = readFileSync(path.join(__dirname, "..", "sql", "schema.sql"), "utf8");

try {
  await sql.unsafe(schema);
  console.log("Schema applied successfully.");

  const result = await sql`
    SELECT column_name, data_type
    FROM information_schema.columns
    WHERE table_name = 'leads'
    ORDER BY ordinal_position
  `;
  console.log("leads table columns:");
  for (const row of result) {
    console.log(`  ${row.column_name}: ${row.data_type}`);
  }
} catch (err) {
  console.error("Failed:", err);
  process.exitCode = 1;
} finally {
  await sql.end();
}
