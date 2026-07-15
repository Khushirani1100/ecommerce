"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface Props {
  page: number;
  totalPages: number;
}

export default function Pagination({
  page,
  totalPages,
}: Props) {
  const params = useSearchParams();

  return (
    <div className="mt-10 flex justify-center gap-2">

      {Array.from({ length: totalPages }).map((_, index) => {
        const search = new URLSearchParams(params.toString());

        search.set("page", String(index + 1));

        return (
          <Link
            key={index}
            href={`/shop?${search.toString()}`}
            className={`rounded px-4 py-2 ${
              page === index + 1
                ? "bg-black text-white"
                : "border"
            }`}
          >
            {index + 1}
          </Link>
        );
      })}

    </div>
  );
}