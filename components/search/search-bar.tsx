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
    <div className="relative">
      <svg
        className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted)]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
        />
      </svg>
      <input
        type="text"
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] pl-10 pr-4 py-2.5 text-sm text-[var(--foreground)] placeholder-stone-400 dark:placeholder-stone-600 focus:border-accent-600 focus:outline-none focus:ring-2 focus:ring-accent-600/20 transition-[border-color,box-shadow] duration-150 ease-[var(--ease-out)]"
      />
    </div>
  );
}
