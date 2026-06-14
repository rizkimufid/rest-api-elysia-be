import { t } from "elysia";

const envSchema = t.Object({
  PORT: t.Numeric({ default: 3000 }),
  DB_HOST: t.String({ default: "localhost" }),
  DB_PORT: t.Numeric({ default: 5432 }),
  DB_NAME: t.String({ default: "learn_backend" }),
  DB_USER: t.String({ default: "postgres" }),
  DB_PASSWORD: t.String({ default: "postgres" }),
  JWT_SECRET: t.String({ minLength: 1 }),
  JWT_EXPIRES_IN: t.String({ default: "15m" }),
  JWT_REFRESH_SECRET: t.String({ minLength: 1 }),
  JWT_REFRESH_EXPIRES_IN: t.String({ default: "7d" }),
  ACCEPT_LANGUAGE: t.String({ default: "en, id" })
});

export type Env = typeof envSchema.static;

function parseNumeric(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
}

function loadEnv(): Env {
  const required: Record<string, string | undefined> = {
    JWT_SECRET: process.env.JWT_SECRET,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
  };

  const missing = Object.entries(required)
    .filter(([, v]) => !v)
    .map(([k]) => k);

  if (missing.length > 0) {
    console.error("❌ Missing required environment variables:");
    missing.forEach((k) => console.error(`   - ${k}`));
    process.exit(1);
  }

  return {
    PORT: parseNumeric(process.env.PORT, 3000),
    DB_HOST: process.env.DB_HOST ?? "localhost",
    DB_PORT: parseNumeric(process.env.DB_PORT, 5432),
    DB_NAME: process.env.DB_NAME ?? "learn_backend",
    DB_USER: process.env.DB_USER ?? "postgres",
    DB_PASSWORD: process.env.DB_PASSWORD ?? "postgres",
    JWT_SECRET: process.env.JWT_SECRET!,
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN ?? "15m",
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET!,
    JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN ?? "7d",
    ACCEPT_LANGUAGE: process.env.ACCEPT_LANGUAGE ?? "en, id"
  };
}

export const env = loadEnv();
