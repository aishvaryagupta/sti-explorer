"use client";

type FilterBarProps = {
  seasons: number[];
  sectors: string[];
  selectedSeason: number | null;
  selectedSector: string | null;
  selectedStatus: string | null;
  onSeasonChange: (season: number | null) => void;
  onSectorChange: (sector: string | null) => void;
  onStatusChange: (status: string | null) => void;
};

export function FilterBar({
  seasons,
  sectors,
  selectedSeason,
  selectedSector,
  selectedStatus,
  onSeasonChange,
  onSectorChange,
  onStatusChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={selectedSeason ?? ""}
        onChange={(e) =>
          onSeasonChange(e.target.value ? Number(e.target.value) : null)
        }
        className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
      >
        <option value="">All Seasons</option>
        {seasons.map((s) => (
          <option key={s} value={s}>
            Season {s}
          </option>
        ))}
      </select>

      <select
        value={selectedSector ?? ""}
        onChange={(e) => onSectorChange(e.target.value || null)}
        className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
      >
        <option value="">All Sectors</option>
        {sectors.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <select
        value={selectedStatus ?? ""}
        onChange={(e) => onStatusChange(e.target.value || null)}
        className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
      >
        <option value="">All Statuses</option>
        <option value="deal">Deal</option>
        <option value="no_deal">No Deal</option>
      </select>
    </div>
  );
}
