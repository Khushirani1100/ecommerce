"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

export default function ProductSearch() {
  const router = useRouter();
  const params = useSearchParams();

  const handleSearch = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const search = new URLSearchParams(params.toString());

    if (e.target.value) {
      search.set("q", e.target.value);
    } else {
      search.delete("q");
    }

    search.set("page", "1");

    router.push(`/shop?${search.toString()}`);
  };

  return (
    <div className="relative">

      <Search
        className="absolute left-3 top-3"
        size={18}
      />

      <input
        defaultValue={params.get("q") ?? ""}
        onChange={handleSearch}
        placeholder="Search..."
        className="w-72 rounded-lg border py-2 pl-10"
      />

    </div>
  );
}