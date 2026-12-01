
import { notFound } from "next/navigation";
import Link from "next/link";

import { getAssetById } from "@/lib/assets";
import { parseAssetId } from "@/lib/validation";
import AssetForm from "@/components/AssetForm";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export const dynamic = "force-dynamic";

type EditAssetPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditAssetPage({
  params,
}: EditAssetPageProps) {

  const { id } = await params;
  const assetId = parseAssetId(id);

  if (assetId === null) {
    notFound();
  }

  const asset = await getAssetById(assetId);

  if (!asset) {
    notFound();
  }

  return (
    <main className="flex-1 bg-slate-50 p-8">
      
      <div className="mx-auto w-full max-w-2xl">
        <Link
          href={`/assets/${asset.id}`}
          className="text-sm font-medium text-indigo-600 hover:underline"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="mr-1.5" aria-hidden="true" />
          Back to asset details
        </Link>

        <div className="flex flex-col items-center justify-center">
          <h1 className="mt-6 text-3xl font-bold text-slate-900">
            Edit Asset
          </h1>

          <p className="mt-2 text-slate-500">
            Update the information for {asset.name}.
          </p>
          
          {/* The key ensures a different asset gets a newly initialized form if React would otherwise reuse the component. */}
          <AssetForm key={asset.id} asset={asset} />
        </div>
      </div>

    </main>
  );
}
