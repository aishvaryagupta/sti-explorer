"use client";

import { useState } from "react";
import { useQueryState, parseAsInteger, parseAsString } from "nuqs";
import type { Company } from "@/lib/types";
import { PitchCard } from "@/components/ui/pitch-card";
import { SearchBar } from "@/components/search/search-bar";
import { FilterBar } from "@/components/search/filter-bar";

type PitchesClientProps = {
  initialPitches: Company[];
  seasons: number[];
  sectors: string[];
};

export function PitchesClient({
  initialPitches,
  seasons,
  sectors,
}: PitchesClientProps) {
  const [season, setSeason] = useQueryState("season", parseAsInteger);
  const [sector, setSector] = useQueryState("sector", parseAsString);
  const [status, setStatus] = useQueryState("status", parseAsString);
  const [searchResults, setSearchResults] = useState<Company[] | null>(null);

  const displayed = searchResults ?? initialPitches;

  const filtered = displayed.filter((pitch) => {
    if (season && pitch.season !== season) return false;
    if (sector && pitch.sector !== sector) return false;
    if (status && pitch.status !== status) return false;
    return true;
  });

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="flex-1">
          <SearchBar items={initialPitches} onResults={setSearchResults} />
        </div>
        <FilterBar
          seasons={seasons}
          sectors={sectors}
          selectedSeason={season}
          selectedSector={sector}
          selectedStatus={status}
          onSeasonChange={setSeason}
          onSectorChange={setSector}
          onStatusChange={setStatus}
        />
      </div>

      <p className="text-xs font-mono text-[var(--muted)] mb-5 tabular-nums">
        {filtered.length} result{filtered.length !== 1 ? "s" : ""}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 stagger-children">
        {filtered.map((pitch) => (
          <PitchCard key={pitch.id} pitch={pitch} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="h-12 w-12 rounded-2xl bg-[var(--subtle)] flex items-center justify-center mb-4">
            <svg className="h-6 w-6 text-[var(--muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
          <p className="text-sm font-medium text-[var(--foreground)]">No pitches found</p>
          <p className="mt-1 text-xs text-[var(--muted)] text-pretty">
            Try adjusting your search or filters
          </p>
        </div>
      )}
    </div>
  );
}
