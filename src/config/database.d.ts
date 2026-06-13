import { Pool } from "pg";
import * as schema from "@/db/schema";
/**
 * Returns the singleton Drizzle database instance.
 * Connection is created lazily on first call, not at import time.
 */
export declare function getDb(): import("drizzle-orm/node-postgres").NodePgDatabase<typeof schema> & {
    $client: Pool;
};
