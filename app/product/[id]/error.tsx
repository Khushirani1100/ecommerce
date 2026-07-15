"use client";

export default function Error({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="py-20 text-center">
      <h2 className="mb-6 text-3xl font-bold text-red-500">
        Failed to load product.
      </h2>

      <button
        onClick={reset}
        className="rounded bg-black px-6 py-3 text-white"
      >
        Try Again
      </button>
    </div>
  );
}