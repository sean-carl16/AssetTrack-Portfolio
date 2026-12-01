export const dynamic = "force-dynamic";

import Link from "next/link";
import { getAssets } from "@/lib/assets";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faComputerMouse, faNetworkWired, faComputer, faPrint, faBoxesPacking, faCircleCheck, faDesktop, faWrench, faBoxArchive } from "@fortawesome/free-solid-svg-icons";

import type { AssetStatus } from "@/types/asset";
import AssetControls from "@/components/AssetControls";
import { ReactNode } from "react";

const statusStyles: Record<AssetStatus, string> = {
    Available: "border-emerald-200 bg-emerald-100 text-emerald-700",

    "In Use": "border-indigo-200 bg-indigo-100 text-indigo-700",

    "Under Maintenance": "border-amber-200 bg-amber-100 text-amber-700 text-center",

    Retired: "border-rose-200 bg-rose-100 text-rose-700",
};

const statusIcons: Record<string, ReactNode> = {
    "Total Assets": <FontAwesomeIcon icon={faBoxesPacking} className="mr-1.5" aria-hidden="true" />,
    
    Available: <FontAwesomeIcon icon={faCircleCheck} className="mr-1.5" aria-hidden="true" />,

    "In Use": <FontAwesomeIcon icon={faDesktop} className="mr-1.5" aria-hidden="true" />,

    "Under Maintenance": <FontAwesomeIcon icon={faWrench} className="mr-1.5" aria-hidden="true" />,

    Retired: <FontAwesomeIcon icon={faBoxArchive} className="mr-1.5" aria-hidden="true" />,
};

const categoryIcons = {
    Computer: <FontAwesomeIcon icon={faComputer} className="mr-1.5"  aria-hidden="true" />,
    
    Printer: <FontAwesomeIcon icon={faPrint} className="mr-1.5"  aria-hidden="true" />,

    Networking: <FontAwesomeIcon icon={faNetworkWired} className="mr-1.5"  aria-hidden="true" />,

    Peripheral: <FontAwesomeIcon icon={faComputerMouse} className="mr-1.5"  aria-hidden="true" />,
};

type AssetsPageProps = {
  searchParams: Promise<{
    search?: string | string[];
    status?: string | string[];
    category?: string | string[];
  }>; 
};

// Search and Status Parameters Filtering
export default async function AssetsPage({
    searchParams,
}: AssetsPageProps) {
    const params = await searchParams;

    const search = (
        Array.isArray(params.search)
            ? params.search[0] ?? ""
            : params.search ?? ""
    ).trim().toLowerCase();

    const status = Array.isArray(params.status)
        ? params.status[0] ?? "All"
        : params.status ?? "All";

    const category = Array.isArray(params.category)
        ? params.category[0] ?? "All"
        : params.category ?? "All";

    const assets = await getAssets();

    const filteredAssets = assets.filter((asset) => {

        const matchesSearch =
            asset.name.toLowerCase().includes(search);

        const matchesStatus =
            status === "All" || asset.status === status;

        const matchesCategory =
            category === "All" || asset.category === category;
        
        return matchesSearch && matchesStatus && matchesCategory;
    });

    return (
        <main className="flex-1 bg-slate-50 p-8">
            <div className="mx-auto w-full max-w-7xl">
                <h1 className="text-3xl font-bold text-slate-900">
                    Asset Inventory
                </h1>

                <p className="mt-2 text-slate-500">
                    View and manage company equipment.
                </p>
            </div>
            
            <div className="mx-auto w-full max-w-7xl">
                {/* Asset Search and Filter Section */}
                <AssetControls />

                <p className="mt-5 text-sm text-slate-500">
                    Showing {filteredAssets.length} of {assets.length} assets.
                </p>
            </div>

            <div className="flex flex-col mx-auto w-full max-w-7xl">

                {/* Asset List Section */}
                {/* If NO Records */}
                {filteredAssets.length === 0 && (
                    <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
                        <h2 className="font-bold text-slate-800">
                            No assets found
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Try changing your search or status filter.
                        </p>
                    </div>
                )}

                {/* Asset Cards */}
                <div className="mt-8 grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">

                    {/* Display default or filtered assets */}
                    {filteredAssets.map((asset) => (
                        <article
                            key={asset.id}
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                        >
                            <div 
                                className="
                                    flex h-full flex-col gap-2 
                                    md:grid 
                                    md:grid-cols-2 
                                    md:grid-rows-[1fr_auto] 
                                    xl:grid-cols-[minmax(0,1fr)_auto]
                                "
                            >
                                {/* Asset Information */}
                                <div className="flex min-w-0 flex-1 flex-col items-start">
                                    <p className="text-xs font-semibold text-slate-400">
                                        Asset #{asset.id}
                                    </p>

                                    <h2 className="mt-1 text-lg font-bold text-slate-900">
                                        {asset.name}
                                    </h2>

                                    <p className="mt-1 mb-5 text-sm text-slate-500">
                                        {categoryIcons[asset.category]}
                                        {asset.category}
                                    </p>
                                </div>

                                {/* Status Pill */}
                                <div 
                                    className="
                                        shrink-0 
                                        md:col-start-2 
                                        md:row-start-1 
                                        md:row-span-2 
                                        md:ml-auto
                                        md:self-start
                                    "
                                >
                                    <p
                                        className={`
                                            w-full text-center
                                            text-sm font-bold
                                            px-3 py-1
                                            rounded-full border-2
                                            md:w-fit
                                            xl:whitespace-nowrap
                                            ${statusStyles[asset.status]}
                                        `}
                                    >
                                        {statusIcons[asset.status]}
                                        {asset.status}
                                    </p>
                                </div>

                                {/* View Details Button */}
                                <Link
                                    href={`/assets/${asset.id}`}
                                    className="
                                        w-full text-center 
                                        rounded-lg bg-indigo-600 
                                        px-4 py-2 
                                        text-sm text-white 
                                        hover:bg-indigo-700 
                                        md:w-fit 
                                        md:col-start-1 
                                        md:row-start-2
                                    "
                                >
                                    View Details
                                </Link>
                            </div>
                            
                        </article>
                    ))}
                    
                </div>
            </div>
        </main>
    );
}