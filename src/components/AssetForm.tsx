
"use client";

import { useState, useTransition } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  ASSET_CATEGORIES,
  ASSET_STATUSES,
} from "@/types/asset";

import { faPlus } from "@fortawesome/free-solid-svg-icons/faPlus";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import type { Asset, AssetInput } from "@/types/asset";

// We can use server side functions here because these new functions 
// are exported from a "use server" module, Next.js handles their 
// execution across the client-server boundary.
import {
    createAssetAction,
    updateAssetAction,
} from "@/app/actions/assets";

import { faBoxOpen, faCircleExclamation, faLayerGroup, faLocationDot, faPenToSquare } from "@fortawesome/free-solid-svg-icons";


type AssetFormProps = {
  asset?: Asset;
};

export default function AssetForm({
    asset,
}: AssetFormProps) {
    const router = useRouter();

    // If asset is supplied, then the component is used for editing.
    const isEditing = asset !== undefined;

    // Holds all four form field values
    const [form, setForm] = useState<AssetInput>({
        name: asset?.name ?? "",
        category: asset?.category ?? "Computer",
        status: asset?.status ?? "Available",
        location: asset?.location ?? "",
    });

    // Tracks whether a request is in progress
    // isSubmitting returns a boolean value, 
    // startTransition is a wrapper function
    const [isSubmitting, startTransition] = useTransition();

    // Stores the submission error message
    const [error, setError] = useState("");


    // Dynamic submission Event Handler for Asset Creation or Editing 
    function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        // Prevent page refresh after submission
        event.preventDefault();

        // Stop if already submitting.
        if (isSubmitting) return;

        // If not submitting, clear errors.
        setError("");

        // Using useTransition() to track the pending operation.
        // If startTransition is ongoing, isSubmitting will be true.
        startTransition(async () => {
            try {
                // If AssetForm passed an asset object, use update asset
                // Server Action, otherwise use create asset Server Action.
                // These functions returns a JS object(success, id/error).
                const result = asset
                    ? await updateAssetAction(asset.id, form)
                    : await createAssetAction(form);

                if (!result.success) {
                    setError(result.error);
                    return;
                }

                // Navigates to a new URL without adding a new entry 
                // to the browser's history stack
                router.replace(`/assets/${result.id}`);

            } catch {
                setError(
                    "Unable to complete the request. Please try again."
                );
            }
        });
    }


    return (
        <form
            onSubmit={handleSubmit}
            className="mt-6 mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
            {/* If there are errors, display it. */}
            {error && (
                <div
                    role="alert"
                    className="mb-5 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
                >
                    {error}
                </div>
            )}

            <fieldset
                disabled={isSubmitting}
                className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2"
            >
                {/* Asset Name */}
                <div className="flex flex-col gap-2 sm:col-span-2">
                    <label
                        htmlFor="name"
                        className="text-sm font-semibold text-slate-700"
                    >
                        <FontAwesomeIcon icon={faBoxOpen} className="mr-1.5 text-indigo-600" aria-hidden="true" />
                        Asset Name
                    </label>

                    <input
                        id="name"
                        type="text"
                        required
                        maxLength={150}
                        value={form.name}
                            onChange={(event) =>
                                setForm({
                                ...form,
                                name: event.target.value,
                            })
                        }
                        placeholder="e.g. Dell Latitude 5440"
                        className="rounded-lg border border-slate-300 px-4 h-10 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                    />
                </div>

                {/* Category */}
                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="category"
                        className="text-sm font-semibold text-slate-700"
                    >
                        <FontAwesomeIcon icon={faLayerGroup} className="mr-1.5 text-indigo-600" aria-hidden="true" />
                        Category
                    </label>

                    <select
                        id="category"
                        value={form.category}
                        onChange={(event) =>
                            setForm({
                                ...form,
                                category: event.target.value as AssetInput["category"],
                            })
                        }
                        className="rounded-lg border border-slate-300 bg-white px-4 h-10 text-sm text-slate-900"
                    >
                        {/* Use the ASSET_CATEGORIES tuple to populate options */}
                        {ASSET_CATEGORIES.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Status */}
                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="status"
                        className="text-sm font-semibold text-slate-700"
                    >
                        <FontAwesomeIcon icon={faCircleExclamation} className="mr-1.5 text-indigo-600" aria-hidden="true" />
                        Status
                    </label>

                    <select
                        id="status"
                        value={form.status}
                        onChange={(event) =>
                                setForm({
                                ...form,
                                status: event.target.value as AssetInput["status"],
                            })
                        }
                        className="rounded-lg border border-slate-300 bg-white px-4 h-10  text-sm text-slate-900"
                    >
                        {/* Use the ASSET_STATUSES tuple to populate options */}
                        {ASSET_STATUSES.map((status) => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Location */}
                <div className="flex flex-col gap-2 sm:col-span-2">
                    <label
                        htmlFor="location"
                        className="text-sm font-semibold text-slate-700"
                    >
                        <FontAwesomeIcon icon={faLocationDot} className="mr-1.5 text-indigo-600" aria-hidden="true" />
                        Location
                    </label>

                    <input
                        id="location"
                        type="text"
                        required
                        maxLength={150}
                        value={form.location}
                        onChange={(event) =>
                            setForm({
                                ...form,
                                location: event.target.value,
                            })
                        }
                        placeholder="e.g. Accounting Department"
                        className="rounded-lg border border-slate-300 px-4 h-10 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                    />
                </div>
            </fieldset>

            <div className="mt-6 flex flex-wrap gap-3">
                
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 md:w-fit"
                >
                    
                    {isEditing
                        ? <FontAwesomeIcon icon={faPenToSquare} className="mr-1.5" aria-hidden="true"/>
                        
                        : <FontAwesomeIcon icon={faPlus} className="mr-1.5" aria-hidden="true"/>}

                    {isSubmitting
                        ? isEditing
                            ? "Saving..."
                            : "Registering..."
                        : isEditing
                            ? "Save Changes"
                            : "Register Asset"}
                </button>
                
                <Link
                    href={asset ? `/assets/${asset.id}` : "/assets"}
                    className="w-full text-center rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 md:w-fit"
                >
                    Cancel
                </Link>
                
            </div>
        </form>
    );

}