"use client";

export default function Error({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="py-24 text-center">

      <h2 className="text-4xl font-bold text-red-500">
        Something went wrong
      </h2>

      <button
        onClick={reset}
        className="
        mt-8
        rounded-lg
        bg-black
        px-6
        py-3
        text-white"
      >
        Try Again
      </button>

    </div>
  );
}