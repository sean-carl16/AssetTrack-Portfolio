
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { deleteAssetAction } from "@/app/actions/assets";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";

type DeleteAssetButtonProps = {
  id: number;
  name: string;
};

export default function DeleteAssetButton({
  id,
  name,
}: DeleteAssetButtonProps) {

  const router = useRouter();

  // Track if currently deleting or not.
  // isDelete returns a boolean.
  const [isDeleting, startTransition] = useTransition();

  // Error State
  const [error, setError] = useState("");


  async function handleDelete() {
    if (isDeleting) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setError("");

    startTransition(async () => {
      try {
        // Call delete Server Action function and get returned object.
        const result = await deleteAssetAction(id);

        if (!result.success) {
          setError(result.error);
          return;
        }

        // If success, navigate to /assets but don't add a new history entry,
        // replace the previous one instead.
        router.replace("/assets")

      } catch {
        setError(
          "Unable to complete the request. Please try again."
        );

      }
    });
  }

  return (
    <div className="w-full md:w-fit">
      <button
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
        className="w-full text-center rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50 md:w-fit"
      >
        <FontAwesomeIcon icon={faTrashCan} className="mr-1.5" aria-hidden="true" />
        {isDeleting ? "Deleting..." : "Delete Asset"}
      </button>

      {error && (
        <p
          role="alert"
          className="mt-2 text-sm text-rose-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}
