
// Preserves the exact literal values and makes the tuple readonly at the TypeScript level.
export const ASSET_CATEGORIES = [
  "Computer",
  "Printer",
  "Networking",
  "Peripheral",
] as const;

export const ASSET_STATUSES = [
  "Available",
  "In Use",
  "Under Maintenance",
  "Retired",
] as const;

export type AssetCategory = 
    (typeof ASSET_CATEGORIES)[number];

export type AssetStatus = 
    (typeof ASSET_STATUSES)[number];

export type Asset = {
    id: number;
    name: string;
    category: AssetCategory;
    status: AssetStatus;
    location: string;
    created_at: Date | null;
};

// Omit Utility Type:
// This creates a new type containing all the properties of Asset except id.
// PostgreSQL automatically generates it using the IDENTITY column.
export type AssetInput = Omit<Asset, "id" | "created_at">;