import "dotenv/config";
import { postgresClient } from "@/src/framework/db/client";

const tables = [
  "audit_logs",
  "customers",
  "files",
  "tasks",
  "requirements",
  "requirement_sources",
  "decisions",
  "projects",
  "__drizzle_migrations",
];

async function main() {
  for (const table of tables) {
    await postgresClient.unsafe(`DROP TABLE IF EXISTS ${table} CASCADE`);
  }

  await postgresClient.end();
  console.log("PostgreSQL database reset completed.");
}

main().catch(async (error: unknown) => {
  await postgresClient.end({ timeout: 1 }).catch(() => undefined);
  console.error(error);
  process.exit(1);
});
