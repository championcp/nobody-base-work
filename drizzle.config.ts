import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/framework/db/schema.ts",
  out: "./drizzle",
  dialect: "sqlite",
  dbCredentials: {
    url: process.env.DATABASE_URL?.replace(/^file:/, "") ?? "./data/dev.db",
  },
  verbose: true,
  strict: false,
});
