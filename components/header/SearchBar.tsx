"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function SearchBar() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    router.push(`/shop?q=${encodeURIComponent(search)}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="hidden xl:flex items-center border rounded-full px-3 w-72"
    >
      <Search size={18} className="text-gray-500" />

      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search category..."
        className="border-none shadow-none focus-visible:ring-0"
      />
    </form>
  );
}