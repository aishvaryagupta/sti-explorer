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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">
        All Pitches
      </h1>
      <PitchesClient
        initialPitches={pitches}
        seasons={seasons}
        sectors={sectors}
      />
    </div>
  );
}
