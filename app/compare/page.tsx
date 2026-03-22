import { getAllPitches } from "@/lib/queries";
import { CompareClient } from "./compare-client";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Compare Pitches",
  description: "Compare two Shark Tank India pitches side by side — ask vs deal, valuations, and sharks.",
};

export default async function ComparePage() {
  const pitches = await getAllPitches();
  const pitchOptions = pitches.map((p) => ({ slug: p.slug, name: p.name }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">
        Compare Pitches
      </h1>
      <CompareClient allPitches={pitchOptions} />
    </div>
  );
}
