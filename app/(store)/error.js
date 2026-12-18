"use client";

export default function StoreError({ reset }) {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <h2 className="text-2xl font-semibold text-neutral-900">
        Something went wrong
      </h2>
      <p className="mt-2 text-sm text-neutral-600">
        Please try again. If the problem continues, reload the page.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 cursor-pointer rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700"
      >
        Try again
      </button>
    </div>
  );
}
