"use client"

// Import the navigation hooks
import {
    useRouter, // Allows changing routes
    usePathname, // Default URL pathname (no query parameters)
    useSearchParams // URL search parameters
} from "next/navigation";

import type { FormEvent } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRotate, faFilter, faMagnifyingGlass, faSort } from "@fortawesome/free-solid-svg-icons";

// This function changes the URL parameters.
export default function AssetControls() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const currentSearch = searchParams.get("search") ?? "";
    const currentStatus = searchParams.get("status") ?? "All";
    const currentCategory = searchParams.get("category") ?? "All";

    function handleFilter(event: FormEvent<HTMLFormElement>) {
        // Stops a form from submitting and reloading the page
        event.preventDefault();
        
        // FormData retrieves the values of named form fields.
        // The form field's name="" attribute determines which key we use.
        const formData = new FormData(event.currentTarget);

        // Gets submitted search value as a string.
        const search = String(
            // Retrieves a search parameter value
            formData.get("search") ?? ""
        ).trim();

        // Gets submitted status value as a string.
        const status = String(
            // Retrieves a status parameter value
            formData.get("status") ?? "All"
        );

        // Gets submitted category value as a string.
        const category = String(
            // Retrieves a category parameter value
            formData.get("category") ?? "All"
        );


        // Create a mutable copy of the read-only search parameters.
        const params = new URLSearchParams(
            // Generates the query string
            searchParams.toString()
        );

        // If submitted search value is set,
        // use it to update the URL search parameter
        if (search) {
            // Update search parameter
            params.set("search", search);
        } else {
            // Removes search parameter
            params.delete("search");
        }

        // If submitted status value is not "All",
        // use it to update the URL status parameter        
        if (status !== "All") {
            // Update status parameter
            params.set("status", status);
        } else {
            // Removes a status parameter
            params.delete("status");
        }

        // If submitted category value is not "All",
        // use it to update the URL category parameter        
        if (category !== "All") {
            // Update category parameter
            params.set("category", category);
        } else {
            // Removes a status parameter
            params.delete("category");
        }

        // Assign the updated URL string to "query"
        const query = params.toString();

        // useRouter
        // This is called programmatic navigation.
        // Navigate to the new URL using the "query" variable if it's set.
        router.push(
            query 
            ? `${pathname}?${query}` 
            : pathname
        );
        
        // Other useRouter methods:
        // router.push(url)	    Navigates and adds a browser history entry
        // router.replace(url)	Navigates without adding a new history entry
        // router.back()	    Navigates backward
        // router.forward()	    Navigates forward
        // router.refresh()	    Requests updated route content from the server
    }


    return (
    <form
        key={searchParams.toString()}
        onSubmit={handleFilter}
        className="mt-6 flex flex-wrap items-end gap-4 rounded-xl border border-slate-200 shadow-sm bg-white p-5"
    >
        <div className="flex min-w-0 flex-[7_1_16rem] flex-col gap-2">
            <label
                htmlFor="asset-search"
                className="text-sm font-semibold text-slate-700"
            >
                <FontAwesomeIcon icon={faMagnifyingGlass} className="mr-1.5" aria-hidden="true"/>
                Search assets
            </label>

            <input
                id="asset-search"
                name="search"
                type="search"
                defaultValue={currentSearch}
                placeholder="Enter asset name..."
                className="h-10 rounded-lg border border-slate-200 px-3 text-sm text-slate-900 outline-none focus:border-indigo-500"
            />
        </div>

        <div className="flex min-w-0 flex-[1_1_10rem] flex-col gap-2">
            <label
                htmlFor="asset-status"
                className="text-sm font-semibold text-slate-700"
            >
                <FontAwesomeIcon icon={faSort} className="mr-1.5" aria-hidden="true"/>
                Status
            </label>

            <select
                id="asset-status"
                name="status"
                defaultValue={currentStatus}
                className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-500"
            >
                <option value="All">All statuses</option>
                <option value="Available">Available</option>
                <option value="In Use">In Use</option>
                <option value="Under Maintenance">Under Maintenance</option>
                <option value="Retired">Retired</option>
            </select>
        </div>

        <div className="flex min-w-0 flex-[1_1_10rem] flex-col gap-2">
            <label
                htmlFor="asset-category"
                className="text-sm font-semibold text-slate-700"
            >
                <FontAwesomeIcon icon={faSort} className="mr-1.5" aria-hidden="true"/>
                Category
            </label>

            <select
                id="asset-category"
                name="category"
                defaultValue={currentCategory}
                className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-500"
            >
                <option value="All">All categories</option>
                <option value="Computer">Computer</option>
                <option value="Networking">Networking</option>
                <option value="Printer">Printer</option>
                <option value="Peripheral">Peripheral</option>
            </select>
        </div>

        <button
            type="submit"
            className="w-full h-10 rounded-lg bg-indigo-600 px-5 text-sm font-semibold text-white hover:bg-indigo-700 md:w-fit"
        >
            <FontAwesomeIcon icon={faFilter} className="mr-1.5" aria-hidden="true"/>
            Apply Filters
        </button>

        <button
            type="button"
            onClick={() => router.push(pathname)}
            className="w-full h-10 rounded-lg border border-slate-200 px-5 text-sm font-semibold text-slate-600 hover:bg-slate-100 md:w-fit"
        >
            <FontAwesomeIcon icon={faRotate} className="mr-1.5" aria-hidden="true"/>
            Reset
        </button>
    </form>
    );
    }
