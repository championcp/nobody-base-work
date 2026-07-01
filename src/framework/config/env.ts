import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  APP_NAME: z.string().default("Nobody Base Work"),
  APP_URL: z.string().url().default("http://localhost:3000"),
  DATABASE_PROVIDER: z.literal("postgres").default("postgres"),
  DATABASE_URL: z
    .string()
    .url()
    .default("postgres://nobody:nobody@localhost:5432/nobody_base_work"),
  AI_GATEWAY_MODE: z.enum(["mock"]).default("mock"),
  AI_API_KEY: z.string().optional().default(""),
});

export const env = envSchema.parse(process.env);

export type AppEnv = typeof env;
