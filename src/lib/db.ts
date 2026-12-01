import "server-only";

import { Pool } from "pg";

// globalThis provides access to the global object in the JavaScript runtime.
// unknown bypasses strict type-checking errors,
// allowing you to assert a new shape where assettrackPool can exist
// as a Pool instance or undefined.
const globalForPg = globalThis as unknown as {
    assettrackPool: Pool | undefined;
};

// In development, saving a file causes frameworks to re-run module files.
// Without precautions, repeatedly reloading database module could create 
// unnecessary connection pools.
export const pool =
    // If a previously created pool exists, reuse it.
    globalForPg.assettrackPool ??

    // Otherwise, create a new connection pool.
    new Pool ({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT ?? 5432),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    });

// In "production", modules only load once at startup
// If runtime environment is NOT "production", store the pool globally.
// So hot reloads reuse it instead of opening duplicate connection pools.
if (process.env.NODE_ENV !== "production") {
    globalForPg.assettrackPool = pool;
}