
export default function Loading() {
    return (
        <main
            className="flex-1 bg-slate-50 p-8"
            aria-busy="true"
        >
            <div className="mx-auto w-full max-w-7xl">

                <h1 className="text-3xl font-bold text-slate-900">
                    Asset Inventory
                </h1>

                <p className="mt-2 text-slate-500" role="status">
                    Loading assets...
                </p>

                {/* Search and Filter Skeleton */}
                <div
                    className="mt-6 flex flex-wrap items-end gap-4 rounded-xl border border-slate-200 shadow-sm bg-white p-5 motion-safe:animate-pulse"
                    aria-hidden="true"
                >
                    {/* Search assets */}
                    <div className="flex min-w-0 flex-[5_1_16rem] flex-col gap-2">
                        <div className="h-5 w-28 rounded bg-slate-200" />
                        <div className="h-10 w-full rounded-lg bg-slate-200" />
                    </div>

                    {/* Status dropdown */}
                    <div className="flex min-w-0 flex-[1_1_10rem] flex-col gap-2">
                        <div className="h-5 w-20 rounded bg-slate-200" />
                        <div className="h-10 w-full rounded-lg bg-slate-200" />
                    </div>

                    {/* Category dropdown */}
                    <div className="flex min-w-0 flex-[1_1_10rem] flex-col gap-2">
                        <div className="h-5 w-20 rounded bg-slate-200" />
                        <div className="h-10 w-full rounded-lg bg-slate-200" />
                    </div>

                    {/* Apply Filters button */}
                    <div className="h-10 w-36 rounded-lg bg-slate-200" />

                    {/* Reset button */}
                    <div className="h-10 w-26 rounded-lg bg-slate-200" />
                </div>

                {/* Results counter skeleton */}
                <div
                    className="mt-5 h-5 w-40 rounded bg-slate-200 motion-safe:animate-pulse"
                    aria-hidden="true"
                />

                {/* Asset Cards Skeleton */}
                <div
                    className="mt-8 grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3"
                    aria-hidden="true"
                >
                    {Array.from({ length: 6 }, (_, index) => (
                        <article
                            key={index}
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm motion-safe:animate-pulse"
                        >
                            <div className="flex h-full flex-col gap-2 md:grid md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_auto]">

                                {/* Asset information */}
                                <div className="flex min-w-0 flex-col items-start">

                                    {/* Asset ID */}
                                    <div className="h-4 w-16 max-w-full rounded bg-slate-200" />

                                    {/* Asset name */}
                                    <div className="mt-1 h-7 w-full rounded bg-slate-200" />

                                    {/* Second line of asset name */}
                                    <div className="mt-1 h-7 w-3/4 rounded bg-slate-200" />

                                    {/* Asset category */}
                                    <div className="mt-1 mb-5 h-5 w-24 max-w-full rounded bg-slate-200" />

                                    {/* View Details button */}
                                    <div className="mt-auto h-9 w-28 max-w-full rounded-lg bg-slate-200" />

                                </div>

                                {/* Status pill */}
                                <div className="min-w-0 md:ml-auto">
                                    <div className="h-8 w-full rounded-full bg-slate-200 md:w-24 md:max-w-full" />
                                </div>

                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </main>
    );
}
