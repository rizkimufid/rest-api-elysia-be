import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { env } from "@/config/env";
import * as schema from "@/db/schema";

let db: ReturnType<typeof createDb> | null = null;

function createDb() {
  const pool = new Pool({
    host: env.DB_HOST,
    port: env.DB_PORT,
    database: env.DB_NAME,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  });

  return drizzle(pool, { schema });
}

/**
 * Returns the singleton Drizzle database instance.
 * Connection is created lazily on first call, not at import time.
 */
export function getDb() {
  if (!db) {
    db = createDb();
  }
  return db;
}
