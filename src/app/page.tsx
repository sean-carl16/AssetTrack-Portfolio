import Link from "next/link";
import type { ReactNode } from "react";
import { getAssets } from "@/lib/assets";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBoxArchive, faBoxesPacking, faCircleCheck, faDesktop, faList, faPlus, faWrench } from "@fortawesome/free-solid-svg-icons";
import { faCircleQuestion } from "@fortawesome/free-regular-svg-icons";


// Change to dynamic rendering for live database statistics.
export const dynamic = "force-dynamic";

const statusIcons: Record<string, ReactNode> = {
    "Total Assets": <FontAwesomeIcon icon={faBoxesPacking} aria-hidden="true" />,
    
    Available: <FontAwesomeIcon icon={faCircleCheck} aria-hidden="true" />,

    "In Use": <FontAwesomeIcon icon={faDesktop} aria-hidden="true" />,

    "Under Maintenance": <FontAwesomeIcon icon={faWrench} aria-hidden="true" />,

    Retired: <FontAwesomeIcon icon={faBoxArchive} aria-hidden="true" />,
};


export default async function Home() {
  const assets = await getAssets();
  
  const statistics = [
    {
      label: "Total Assets",
      count: assets.length,
      color: "text-slate-900",
      iconstyle: "bg-slate-100 text-slate-600",
    },

    {
      label: "Available",
      count: assets.filter(
        (asset) => asset.status === "Available"
      ).length,
      color: "text-emerald-700",
      iconstyle: "bg-emerald-100 text-emerald-700",
    },

    {
      label: "In Use",
      count: assets.filter(
        (asset) => asset.status === "In Use"
      ).length,
      color: "text-indigo-700",
      iconstyle: "bg-indigo-100 text-indigo-700",
    },

    {
      label: "Under Maintenance",
      count: assets.filter(
        (asset) => asset.status === "Under Maintenance"
      ).length,
      color: "text-amber-600",
      iconstyle: "bg-amber-100 text-amber-600",
    },

    {
      label: "Retired",
      count: assets.filter(
        (asset) => asset.status === "Retired"
      ).length,
      color: "text-rose-700",
      iconstyle: "bg-rose-100 text-rose-700",
    },
  ]


  return (
    <main className="flex-1 bg-slate-50 p-8">
      <div className="flex flex-col mx-auto w-full max-w-7xl">
      
        <h1 className="text-3xl font-bold text-slate-900">
          AssetTrack
        </h1>

        <p className="mt-2 text-slate-500">
          IT Asset Management System
        </p>

        <nav className="mt-6 flex flex-wrap gap-3">
          <Link 
            href="/assets"
            className="w-full text-center rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 sm:w-fit"
          >
            <FontAwesomeIcon icon={faList} className="mr-1.5" aria-hidden="true" />
            View Assets
          </Link>

          <Link 
            href="/assets/create"
            className="w-full text-center rounded-lg bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700 sm:w-fit"
          >
            <FontAwesomeIcon icon={faPlus} className="mr-1.5" aria-hidden="true" />
            Register Asset
          </Link>

          <Link 
            href="/about"
            className="w-full text-center rounded-lg bg-slate-700 px-4 py-2 text-white hover:bg-slate-800 sm:w-fit"
          >
            <FontAwesomeIcon icon={faCircleQuestion} className="text-lg mr-1.5" aria-hidden="true" />
            About
          </Link>
        </nav>
     

        <section className="mt-10">
          <h2 className="text-xl font-bold text-slate-900">
            Inventory Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Current status of registered IT equipment.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {statistics.map((stat) => (
              <article
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                {/* Status Icons */}
                <p 
                  className={`
                    ${stat.iconstyle} 
                    flex items-center justify-center
                    w-12 h-12 mb-2
                    text-2xl rounded-xl
                  `} 
                >
                  {statusIcons[stat.label]}
                </p>
                
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>

                <p className={`mt-3 text-3xl font-bold ${stat.color}`}>
                  {stat.count}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}