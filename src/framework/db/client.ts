import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { env } from "@/src/framework/config/env";
import * as schema from "./schema";

function resolveSqlitePath(databaseUrl: string) {
  return databaseUrl.replace(/^file:/, "");
}

function ensureDatabaseDirectory(databasePath: string) {
  const directory = path.dirname(databasePath);
  if (directory && directory !== ".") {
    fs.mkdirSync(directory, { recursive: true });
  }
}

if (env.DATABASE_PROVIDER !== "sqlite") {
  throw new Error("Foundation MVP only supports sqlite at runtime.");
}

const databasePath = resolveSqlitePath(env.DATABASE_URL);
ensureDatabaseDirectory(databasePath);

const globalForDb = globalThis as unknown as {
  sqlite?: Database.Database;
};

export const sqlite =
  globalForDb.sqlite ?? new Database(databasePath, { fileMustExist: false });

if (env.NODE_ENV !== "production") {
  globalForDb.sqlite = sqlite;
}

export const db = drizzle(sqlite, { schema });
