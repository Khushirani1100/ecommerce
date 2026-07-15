"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function ProductSort() {
  const router = useRouter();

  const params = useSearchParams();

  function handleChange(value: string) {
    const search = new URLSearchParams(params.toString());

    if (value === "") {
      search.delete("sort");
    } else {
      search.set("sort", value);
    }

    router.push(`/shop?${search.toString()}`);
  }

  return (
    <select
      defaultValue={params.get("sort") ?? ""}
      onChange={(e) => handleChange(e.target.value)}
      className="rounded-lg border p-2"
    >
      <option value="">Default</option>
      <option value="price-asc">Price Low → High</option>
      <option value="price-desc">Price High → Low</option>
    </select>
  );
}