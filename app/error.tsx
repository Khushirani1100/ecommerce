"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="py-24 text-center">

      <h2 className="text-3xl font-bold text-red-500">
        Something went wrong
      </h2>

      <button
        onClick={reset}
        className="mt-6 rounded bg-black px-6 py-3 text-white"
      >
        Try Again
      </button>

    </div>
  );
}