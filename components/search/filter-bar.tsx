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

const selectClasses =
  "rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--foreground)] focus:border-accent-600 focus:outline-none focus:ring-2 focus:ring-accent-600/20 transition-[border-color,box-shadow] duration-150 ease-[var(--ease-out)]";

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
    <div className="flex flex-wrap items-center gap-2.5">
      <select
        value={selectedSeason ?? ""}
        onChange={(e) =>
          onSeasonChange(e.target.value ? Number(e.target.value) : null)
        }
        className={selectClasses}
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
        className={selectClasses}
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
        className={selectClasses}
      >
        <option value="">All Statuses</option>
        <option value="deal">Deal</option>
        <option value="no_deal">No Deal</option>
      </select>
    </div>
  );
}
