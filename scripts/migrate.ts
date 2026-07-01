import "dotenv/config";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { db, postgresClient } from "@/src/framework/db/client";

async function main() {
  await migrate(db, {
    migrationsFolder: "drizzle",
  });

  await postgresClient.end();
  console.log("Database migrations completed.");
}

main().catch(async (error: unknown) => {
  await postgresClient.end({ timeout: 1 }).catch(() => undefined);
  console.error(error);
  process.exit(1);
});
