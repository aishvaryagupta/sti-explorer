import { getAllPitches, getDistinctSeasons, getDistinctSectors } from "@/lib/queries";
import { PitchesClient } from "./pitches-client";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "All Pitches — Shark Tank India",
  description: "Every pitch that walked into the Tank. Search, filter, and explore deals across all seasons of Shark Tank India.",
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
          Every Pitch in the Tank
        </h1>
        <p className="mt-2 text-[var(--muted)] text-sm leading-relaxed text-pretty">
          {pitches.length} entrepreneurs walked in across {seasons.length} seasons. Find out who got a deal.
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
