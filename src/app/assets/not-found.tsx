import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 bg-slate-50 p-8">
      <section className="mx-auto w-full max-w-7xl mt-12 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-5xl font-extrabold text-indigo-600">
          404
        </p>

        <h1 className="mt-4 text-2xl font-bold text-slate-900">
          Asset not found
        </h1>

        <p className="mt-3 text-sm text-slate-500">
          The requested asset does not exist or may
          have been removed from the inventory.
        </p>

        <Link
          href="/assets"
          className="mt-6 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Return to Inventory
        </Link>
      </section>
    </main>
  );    
}