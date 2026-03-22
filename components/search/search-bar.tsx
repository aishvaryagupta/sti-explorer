"use client";

import { useState, useMemo } from "react";
import Fuse from "fuse.js";
import type { Company } from "@/lib/types";

type SearchBarProps = {
  items: Company[];
  onResults: (results: Company[]) => void;
  placeholder?: string;
};

export function SearchBar({
  items,
  onResults,
  placeholder = "Search pitches...",
}: SearchBarProps) {
  const [query, setQuery] = useState("");

  const fuse = useMemo(
    () =>
      new Fuse(items, {
        keys: [
          { name: "name", weight: 0.4 },
          { name: "founder", weight: 0.3 },
          { name: "description", weight: 0.2 },
          { name: "sector", weight: 0.1 },
        ],
        threshold: 0.3,
        includeScore: true,
        minMatchCharLength: 2,
      }),
    [items]
  );

  function handleSearch(value: string) {
    setQuery(value);
    if (value.trim().length < 2) {
      onResults(items);
    } else {
      const results = fuse.search(value);
      onResults(results.map((r) => r.item));
    }
  }

  return (
    <input
      type="text"
      value={query}
      onChange={(e) => handleSearch(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
    />
  );
}
