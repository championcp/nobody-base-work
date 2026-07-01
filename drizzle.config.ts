import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/framework/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url:
      process.env.DATABASE_URL ??
      "postgres://nobody:nobody@localhost:5432/nobody_base_work",
  },
  verbose: true,
  strict: false,
});
