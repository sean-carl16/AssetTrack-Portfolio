// Prevent database modules from being accidentally imported into Client Components.
import "server-only";

import { pool } from "@/lib/db";
import type { Asset, AssetInput } from "@/types/asset";


// Retrieve all assets.
export async function getAssets(): Promise<Asset[]> {
    const result = await pool.query<Asset>(`
        SELECT id, name, category, status, location
        FROM assets
        ORDER BY id DESC
    `);

    // Return rows property which contains an array of objects (rows)
    return result.rows;
}


// Retrieve a specifiv asset by its ID.
export async function getAssetById(
    id: number
): Promise<Asset | undefined> {
    const result = await pool.query<Asset>(
        `SELECT id, name, category, status, location, created_at
        FROM assets
        WHERE id = $1`,
        [id] // Parameterized queries help protect against SQL injection.
    );

    // Return first result row.
    return result.rows[0];
};


// Insert new asset record
export async function createAsset(
    data: AssetInput
): Promise<Asset> {
    
    const result = await pool.query<Asset>(
        `
            INSERT INTO assets (
                name,
                category,
                status,
                location
            )
            VALUES ($1, $2, $3, $4)
            RETURNING id, name, category, status, location, created_at
        `,
        [
            data.name,
            data.category,
            data.status,
            data.location,
        ]
    );

    return result.rows[0];
}


// Update existing asset record
export async function updateAsset(
  id: number,
  data: AssetInput
): Promise<Asset | undefined> {

  const result = await pool.query<Asset>(
    `
      UPDATE assets
      SET
        name = $1,
        category = $2,
        status = $3,
        location = $4
      WHERE id = $5
      RETURNING id, name, category, status, location, created_at
    `,
    [
      data.name,
      data.category,
      data.status,
      data.location,
      id,
    ]
  );

  return result.rows[0];
}


// Delete existing asset record
export async function deleteAsset(
  id: number
): Promise<boolean> {

  const result = await pool.query(
    `
      DELETE FROM assets
      WHERE id = $1
    `,
    [id]
  );

  // Did it delete anything?
  // The rowCount property in result object tells us how many rows were affected
  return result.rowCount === 1;
}

