"use client";

import { useRouter, useSearchParams } from "next/navigation";

const categories = [
  "all",
  "electronics",
  "jewelery",
  "men's clothing",
  "women's clothing",
];

export default function CategoryFilter() {
  const router = useRouter();

  const params = useSearchParams();

  function handleChange(value: string) {
    const search = new URLSearchParams(params.toString());

    if (value === "all") {
      search.delete("category");
    } else {
      search.set("category", value);
    }

    search.set("page", "1");

    router.push(`/shop?${search.toString()}`);
  }

  return (
    <select
      defaultValue={params.get("category") ?? "all"}
      onChange={(e) => handleChange(e.target.value)}
      className="rounded-lg border p-2"
    >
      {categories.map((item) => (
        <option
          key={item}
          value={item}
        >
          {item}
        </option>
      ))}
    </select>
  );
}