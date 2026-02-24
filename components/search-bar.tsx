"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/?q=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 max-w-[600px]">
      <input
        type="text"
        placeholder="Buscar produtos, marcas e muito mais..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="h-10 flex-1 rounded-l-sm border-0 bg-ml-card px-4 text-sm text-ml-text shadow-sm outline-none placeholder:text-ml-text-light focus:ring-2 focus:ring-ml-blue/30"
      />
      <button
        type="submit"
        className="flex h-10 w-11 items-center justify-center rounded-r-sm bg-ml-card shadow-sm hover:bg-ml-border"
        aria-label="Buscar"
      >
        <Search className="h-5 w-5 text-ml-text-light" />
      </button>
    </form>
  );
}
