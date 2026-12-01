
"use client";

import { useEffect } from "react";

type AssetErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AssetError({
  error,
  reset,
}: AssetErrorProps) {
  useEffect(() => {
    console.error("Asset page error:", error);
  }, [error]);

  return (
    <main className="flex-1 bg-slate-50 p-8">
      <section
        role="alert"
        className="max-w-xl rounded-2xl border border-rose-200 bg-white p-8 shadow-sm"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-rose-600">
          Something went wrong
        </p>

        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          Unable to load assets
        </h1>

        <p className="mt-3 text-sm text-slate-500">
          An unexpected error occurred while retrieving
          the asset information. Please try again.
        </p>

        <button
          type="button"
          onClick={() => reset()}
          className="mt-6 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Try Again
        </button>
      </section>
    </main>
  );
}
