
import AssetForm from "@/components/AssetForm";

export default function CreateAssetPage() {
    return (
        <main className="flex-1 bg-slate-50 p-8">
            <div className="flex flex-col items-center justify-center mx-auto w-full max-w-2xl">
                <h1 className="text-3xl font-bold text-slate-900">
                    Register Asset
                </h1>

                <p className="mt-2 text-slate-500">
                    Register new equipment into the system.
                </p>
                
                {/* Imported AssetForm */}
                <AssetForm />
            </div>
        </main>
    );
}
