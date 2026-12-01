import { getAssets, createAsset } from "@/lib/assets";
import { validateAsset } from "@/lib/validation";

// GET ROUTE HANDLER - /api/assets
// Whenever a GET request reaches /api/assets, Next.js executes this function.
export async function GET() {
    try {
        const assets = await getAssets();

        return Response.json(assets, {
            status: 200,
        });

    } catch (error) {
        console.error("Failed to retrieve assets:", error);

        return Response.json(
            {error: "Failed to retrieve assets."},
            {status: 500}
        );
    }
}


// POST ROUTE HANDLER - /api/assets
// Whenever a POST request reaches /api/assets, Next.js executes this function.
export async function POST(request: Request) {
  let body: unknown;

    try {
        // Get request body
        body = await request.json();
    } catch {
        return Response.json(
            { error: "Invalid JSON request body." },
            { status: 400 }
        );
    }

    // Validate the request body
    const validation = validateAsset(body);

    // If NOT successful, return an error.
    if (!validation.success) {
        return Response.json(
            { error: validation.error },
            { status: 400 }
        );
    }

    try {
        // Save validated body to database and get the returned row.
        const asset = await createAsset(validation.data);

        // Send status CREATED
        return Response.json(asset, {
            status: 201,
            headers: {
                Location: `/api/assets/${asset.id}`,
            },
        });

    } catch (error) {
        console.error("Failed to create asset:", error);

        return Response.json(
            { error: "Failed to register asset." },
            { status: 500 }
        );
  }
}
