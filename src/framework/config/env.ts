import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  APP_NAME: z.string().default("Nobody Base Work"),
  APP_URL: z.string().url().default("http://localhost:3000"),
  DATABASE_PROVIDER: z.enum(["sqlite", "postgres"]).default("sqlite"),
  DATABASE_URL: z.string().default("file:./data/dev.db"),
  POSTGRES_URL: z.string().optional().default(""),
  AI_GATEWAY_MODE: z.enum(["mock"]).default("mock"),
  AI_API_KEY: z.string().optional().default(""),
});

export const env = envSchema.parse(process.env);

export type AppEnv = typeof env;
