import { getAllPitches, getDistinctSeasons, getDistinctSectors } from "@/lib/queries";
import { PitchesClient } from "./pitches-client";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "All Pitches",
  description: "Browse and search every pitch from all seasons of Shark Tank India.",
};

export default async function PitchesPage() {
  const [pitches, seasons, sectors] = await Promise.all([
    getAllPitches(),
    getDistinctSeasons(),
    getDistinctSectors(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-xl animate-fade-in-up">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] text-balance">
          All Pitches
        </h1>
        <p className="mt-2 text-[var(--muted)] text-sm leading-relaxed text-pretty">
          {pitches.length} pitches across {seasons.length} seasons. Search by name, founder, or sector.
        </p>
      </div>
      <PitchesClient
        initialPitches={pitches}
        seasons={seasons}
        sectors={sectors}
      />
    </div>
  );
}
