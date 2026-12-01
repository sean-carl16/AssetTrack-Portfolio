
// Next.js function that stops rendering the current route 
// segment and displays a not-found page.
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAssetById } from "@/lib/assets";
import DeleteAssetButton from "@/components/DeleteAssetButton";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faComputer, faComputerMouse, faNetworkWired, faCalendar, faPenToSquare, faPrint, faLocationDot, faLayerGroup, faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import { AssetStatus } from "@/types/asset";


// Render dynamically
export const dynamic = "force-dynamic";


// Next.js automatically provides a params prop 
// containing the dynamic route parameters.
type AssetDetailsProps = {
    params: Promise<{id: string;}>;
};

const statusStyles: Record<AssetStatus, string> = {
    Available: "border-emerald-200 bg-emerald-100 text-emerald-700",

    "In Use": "border-indigo-200 bg-indigo-100 text-indigo-700",

    "Under Maintenance": "border-amber-200 bg-amber-100 text-amber-700 text-center",

    Retired: "border-rose-200 bg-rose-100 text-rose-700",
};

const categoryIcons = {
    Computer: <FontAwesomeIcon icon={faComputer} className="text-indigo-600 mr-1.5"  aria-hidden="true" />,
    
    Printer: <FontAwesomeIcon icon={faPrint} className="text-indigo-600 mr-1.5"  aria-hidden="true" />,

    Networking: <FontAwesomeIcon icon={faNetworkWired} className="text-indigo-600 mr-1.5"  aria-hidden="true" />,

    Peripheral: <FontAwesomeIcon icon={faComputerMouse} className="text-indigo-600 mr-1.5"  aria-hidden="true" />,
};


export default async function AssetDetailsPage({
    params,
}: AssetDetailsProps) {
    // Extract the id.
    // params is a Promise, so we use await to retrieve its resolved value.
    // URL parameters are strings, even when they contain numeric characters.
    const { id } = await params;
    const assetId = Number(id);

    // Parameter ID and Asset ID Validation
    if (
        !/^[1-9]\d*$/.test(id) ||
        !Number.isSafeInteger(assetId) ||
        assetId > 2147483647
    ) {
        // Stop rendering and display not found message.
        notFound();
    }

    const asset = await getAssetById(assetId);

    // If no matching asset id, stop rendering and display not found message.
    if (!asset) {
        notFound();
    }

    const createdAt = asset.created_at ? new Date(asset.created_at) : null;

    const formattedDate = createdAt
        ? new Intl.DateTimeFormat("en-US", {
                dateStyle: "long",
                timeZone: "Asia/Manila",
            }).format(createdAt)
        : null;

    const formattedTime = createdAt
        ? new Intl.DateTimeFormat("en-US", {
                timeStyle: "short",
                timeZone: "Asia/Manila",
            }).format(createdAt)
        : null;

    return (
    <main className="flex-1 bg-slate-50 p-8">
        <div className="mx-auto w-full max-w-2xl">
            <Link
                href="/assets"
                className="text-sm font-medium text-indigo-600 hover:underline"
            >
                <FontAwesomeIcon icon={faArrowLeft} className="mr-1.5" aria-hidden="true" />
                Back to inventory
            </Link>
        </div>

        <div className="flex flex-col items-center justify-center mx-auto w-full max-w-2xl">
            <article className="mt-6 max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm w-full max-w-2xl">
            <p className="text-sm text-slate-400">
                Asset #{asset.id}
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
                {asset.name}
            </h1>

                <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                        <dt className="text-sm text-slate-500">
                            <FontAwesomeIcon icon={faLayerGroup} className="mr-1" aria-hidden="true" />
                            Category
                        </dt>
                        <dd className="mt-1 font-semibold text-slate-900">
                            {categoryIcons[asset.category]}
                            {asset.category}
                        </dd>
                    </div>

                    <div>
                        <dt className="text-sm text-slate-500">
                            <FontAwesomeIcon icon={faCircleExclamation} className="mr-1" aria-hidden="true" />
                            Status
                        </dt>
                        <dd 
                            className={`
                                mt-1
                                w-fit
                                font-bold
                                px-3 py-1
                                rounded-full border-2
                                ${statusStyles[asset.status]}
                            `}>
                            {asset.status}
                        </dd>
                    </div>

                    <div>
                        <dt className="text-sm text-slate-500">
                            <FontAwesomeIcon icon={faLocationDot} className="mr-1" aria-hidden="true" />
                            Location
                        </dt>
                        <dd className="mt-1 font-semibold text-slate-900">
                            {asset.location}
                        </dd>
                    </div>

                    <div>
                        <dt className="text-sm text-slate-500">
                            <FontAwesomeIcon icon={faCalendar} className="mr-1" aria-hidden="true" />
                            Date Added
                        </dt>
                        <dd className="mt-1">
                            {createdAt ? (
                            <>
                                <p className="font-semibold text-slate-900">
                                {formattedDate}
                                </p>

                                <p className="text-sm text-slate-400">
                                {formattedTime}
                                </p>
                            </>
                            ) : (
                            <p className="text-sm text-slate-400">
                                Not recorded
                            </p>
                            )}
                        </dd>
                    </div>
                </dl>

                <div className="mt-8 flex flex-wrap items-start gap-3 border-t border-slate-200 pt-6">
                    <Link
                        href={`/assets/${asset.id}/edit`}
                        className="w-full text-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 md:w-fit"
                    >
                        <FontAwesomeIcon icon={faPenToSquare} className="mr-1.5" aria-hidden="true" />
                        Edit Asset
                    </Link>

                    <DeleteAssetButton
                        id={asset.id}
                        name={asset.name}
                    />
                </div>
            </article>
        </div>
    </main>
    );

}
