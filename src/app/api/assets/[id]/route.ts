import { 
    getAssetById,
    updateAsset,
    deleteAsset,
} from "@/lib/assets";

import {
    validateAsset,
    parseAssetId,
} from "@/lib/validation";

type AssetRouteContext = {
    params: Promise<{id: string}>;
};


// GET ROUTE HANDLER - /api/assets/[id]
// Whenever a GET request reaches /api/assets/[id], Next.js executes this function.
export async function GET(
    // Request object represents the incoming HTTP request.
    request: Request,
    { params }: AssetRouteContext
) {
    
    try {
        const { id } = await params;

        // Validate the asset ID.
        const assetId = parseAssetId(id);

        if (assetId === null) {
            return Response.json(
                { error: "Invalid asset ID." },
                { status: 400 }
            );
        }

        const asset = await getAssetById(assetId);

        // Check whether the asset exists.
        if (!asset) {
            return Response.json(
                { error: "Asset not found." },
                { status: 404 }
            );
        }

        // Success, return Response object
        return Response.json(asset, {
            status: 200,
        });  

    } catch (error) {
        console.error("Failed to retrieve asset:", error);

        return Response.json(
            { error: "Failed to retrieve asset." },
            { status: 500 }
        );
    }
}


// PATCH ROUTE HANDLER - /api/assets/[id]
// Whenever a PATCH request reaches /api/assets/[id], Next.js executes this function.
export async function PATCH(
  request: Request,
  { params }: AssetRouteContext
) {
  const { id } = await params;
  const assetId = parseAssetId(id);

  if (assetId === null) {
    return Response.json(
      { error: "Invalid asset ID." },
      { status: 400 }
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const validation = validateAsset(body);

  if (!validation.success) {
    return Response.json(
      { error: validation.error },
      { status: 400 }
    );
  }

  try {
    const asset = await updateAsset(
      assetId,
      validation.data
    );

    if (!asset) {
      return Response.json(
        { error: "Asset not found." },
        { status: 404 }
      );
    }

    return Response.json(asset, {
      status: 200,
    });

  } catch (error) {
    console.error("Failed to update asset:", error);

    return Response.json(
      { error: "Failed to update asset." },
      { status: 500 }
    );
  }
}


// DELETE ROUTE HANDLER - /api/assets/[id]
// Whenever a DELETE request reaches /api/assets/[id], Next.js executes this function.
export async function DELETE(
  request: Request,
  { params }: AssetRouteContext
) {
  const { id } = await params;
  const assetId = parseAssetId(id);

  if (assetId === null) {
    return Response.json(
      { error: "Invalid asset ID." },
      { status: 400 }
    );
  }

  try {
    const deleted = await deleteAsset(assetId);

    if (!deleted) {
      return Response.json(
        { error: "Asset not found." },
        { status: 404 }
      );
    }

    // If success, return No Content, status 204.
    return new Response(null, {
      status: 204,
    });

  } catch (error) {
    console.error("Failed to delete asset:", error);

    return Response.json(
      { error: "Failed to delete asset." },
      { status: 500 }
    );
  }
}

