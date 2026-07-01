import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "@/src/framework/config/env";
import * as schema from "./schema";

if (env.DATABASE_PROVIDER !== "postgres") {
  throw new Error("Only PostgreSQL is supported as the primary database.");
}

const globalForDb = globalThis as unknown as {
  postgresClient?: postgres.Sql;
};

export const postgresClient =
  globalForDb.postgresClient ??
  postgres(env.DATABASE_URL, {
    max: 10,
    prepare: false,
  });

if (env.NODE_ENV !== "production") {
  globalForDb.postgresClient = postgresClient;
}

export const db = drizzle(postgresClient, { schema });
