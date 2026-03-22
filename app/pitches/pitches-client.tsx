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
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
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

      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        {filtered.length} pitch{filtered.length !== 1 ? "es" : ""}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((pitch) => (
          <PitchCard key={pitch.id} pitch={pitch} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-500 dark:text-gray-400 py-12">
          No pitches match your filters.
        </p>
      )}
    </div>
  );
}
