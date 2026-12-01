// DATA ACCESS LAYER

// "use server"; Marks asynchronous functions as Server Functions

// It allows our exported asynchronous functions to be invoked
// from Client Components through Next.js.

// Next.js provides a server reference to the browser rather than 
// sending our actual database implementation to it.

// This is the reason we can import a Server Action into a Client Component
// but cannot directly import our ordinary server-only database functions
"use server";

import {
    createAsset,
    updateAsset,
    deleteAsset,
} from "@/lib/assets";

import {
    validateAsset,
    parseAssetId,
} from "@/lib/validation";

import { revalidatePath } from "next/cache";

// Discriminated union type for Server Action returned results.
// The "discriminator field/tag" here is the success property.
type AssetActionResult = 
    | { success: true; id: number }
    | { success: false; error: string };


// CREATE ASSET SERVER ACTION
export async function createAssetAction(
    input: unknown 
): Promise<AssetActionResult> {

    // Reuse Validation
    const validation = validateAsset(input);

    if (!validation.success) {
        return {
            success: false,
            error: validation.error,
        };
    }

    let asset;

    try {
        // Call data access function
        asset = await createAsset(validation.data);
        
    } catch (error) {
        console.error("Failed to create asset:", error);

        return{
            success: false,
            error: "Failed to register asset."
        };
    }

    // This invalidates the relevant cached route content 
    // so Next.js can provide updated results.
    revalidatePath("/asset");

    // With Server Actions, we can return a serializable JavaScript object:
    return {
        success: true,
        id: asset.id,
    };
}


// UPDATE ASSET SERVER ACTION
export async function updateAssetAction(
  id: number,
  input: unknown
): Promise<AssetActionResult> {

  const assetId = parseAssetId(String(id));

  if (assetId === null) {
    return {
      success: false,
      error: "Invalid asset ID.",
    };
  }

  const validation = validateAsset(input);

  if (!validation.success) {
    return {
      success: false,
      error: validation.error,
    };
  }

  try {
    const asset = await updateAsset(
      assetId,
      validation.data
    );

    if (!asset) {
      return {
        success: false,
        error: "Asset not found.",
      };
    }

  } catch (error) {
    console.error("Failed to update asset:", error);

    return {
      success: false,
      error: "Failed to update asset.",
    };
  }

  // Asset status in dashboard may have changed
  revalidatePath("/");

  // Inventory information may have changed
  revalidatePath("/assets");

  // Details must reflect the updated record
  revalidatePath(`/assets/${assetId}`);

  // Future editing should display updated values
  revalidatePath(`/assets/${assetId}/edit`);

  return {
    success: true,
    id: assetId,
  };
}


// DELETE ASSET SERVER ACTION
export async function deleteAssetAction(
  id: number
): Promise<AssetActionResult> {

  const assetId = parseAssetId(String(id));

  if (assetId === null) {
    return {
      success: false,
      error: "Invalid asset ID.",
    };
  }

  try {
    const deleted = await deleteAsset(assetId);

    if (!deleted) {
      return {
        success: false,
        error: "Asset not found.",
      };
    }

  } catch (error) {
    console.error("Failed to delete asset:", error);

    return {
      success: false,
      error: "Failed to delete asset.",
    };
  }

  revalidatePath("/");
  revalidatePath("/assets");
  revalidatePath(`/assets/${assetId}`);
  revalidatePath(`/assets/${assetId}/edit`);

  return {
    success: true,
    id: assetId,
  };
}

