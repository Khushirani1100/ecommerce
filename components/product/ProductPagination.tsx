"use client";

export default function ProductPagination() {
  return (
    <div className="mt-10 flex justify-center gap-3">

      <button className="rounded border px-4 py-2">
        Previous
      </button>

      <button className="rounded bg-black px-4 py-2 text-white">
        1
      </button>

      <button className="rounded border px-4 py-2">
        2
      </button>

      <button className="rounded border px-4 py-2">
        Next
      </button>

    </div>
  );
}