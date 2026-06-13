import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import { env } from "@/config/env";

async function runMigrate() {
  const pool = new Pool({
    host: env.DB_HOST,
    port: env.DB_PORT,
    database: env.DB_NAME,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
  });

  const db = drizzle(pool);

  console.log("🔄 Running migrations...");
  await migrate(db, { migrationsFolder: "./drizzle/migrations" });
  console.log("✅ Migrations complete!");

  await pool.end();
}

runMigrate().catch((err) => {
  console.error("❌ Migration failed:", err);
  process.exit(1);
});
