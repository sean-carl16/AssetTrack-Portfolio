import {
    ASSET_CATEGORIES,
    ASSET_STATUSES,
} from "@/types/asset";

import type { AssetInput } from "@/types/asset";

// Discriminated Union
// Validation function can return one of two possible object structures.
type ValidationResult = 
    | {success: true; data: AssetInput }
    | { success: false; error: string };


// Validate Asset
export function validateAsset(
    // We don't know what someone might send to our API.
    // Using unknown encourages us to check the incoming value before trusting it.
    body: unknown
): ValidationResult {

    if (
        typeof body !== "object" ||
        body === null ||
        Array.isArray(body)
    ) {
        return {
            success: false,
            error: "Invalid request body.",
        };
    }

    const input = body as Record<string, unknown>;

    const name = 
        typeof input.name === "string"
            ? input.name.trim()
            : "";

    const location = 
        typeof input.location === "string"
            ? input.location.trim()
            : "";

    const category = ASSET_CATEGORIES.find(
        (value) => value === input.category
    );

    const status = ASSET_STATUSES.find(
        (value) => value === input.status
    );

    if (!name || name.length > 150) {
        return {
            success: false,
            error: "Asset name must contain 1 to 150 characters.",
        };
    }

    if (!category) {
        return {
            success: false,
            error: "Invalid asset category."
        };
    }

    if (!status) {
        return {
            success: false,
            error: "Invalid asset status."
        };
    }

    if (!location || location.length > 150) {
        return {
            success: false,
            error: "Location must contain 1 to 150 characters."
        };
    }

    // If all inputs are VALID return results.
    return {
        success: true,
        data: {
            name,
            category,
            status,
            location,
        },
    };
}

// Reusable ID validation function
export function parseAssetId(
    id: string
): number | null {

    const assetId = Number(id);

    if (
        !/^[1-9]\d*$/.test(id) ||
        !Number.isSafeInteger(assetId) ||
        assetId > 2147483647
    ) {
        return null;
    }

    return assetId;
}