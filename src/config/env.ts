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
    JWT_SECRET: Bun.env.JWT_SECRET,
    JWT_REFRESH_SECRET: Bun.env.JWT_REFRESH_SECRET,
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
    PORT: parseNumeric(Bun.env.PORT, 3000),
    DB_HOST: Bun.env.DB_HOST ?? "localhost",
    DB_PORT: parseNumeric(Bun.env.DB_PORT, 5432),
    DB_NAME: Bun.env.DB_NAME ?? "learn_backend",
    DB_USER: Bun.env.DB_USER ?? "postgres",
    DB_PASSWORD: Bun.env.DB_PASSWORD ?? "postgres",
    JWT_SECRET: Bun.env.JWT_SECRET!,
    JWT_EXPIRES_IN: Bun.env.JWT_EXPIRES_IN ?? "15m",
    JWT_REFRESH_SECRET: Bun.env.JWT_REFRESH_SECRET!,
    JWT_REFRESH_EXPIRES_IN: Bun.env.JWT_REFRESH_EXPIRES_IN ?? "7d",
    ACCEPT_LANGUAGE: Bun.env.ACCEPT_LANGUAGE ?? "en, id"
  };
}

export const env = loadEnv();
