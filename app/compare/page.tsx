import { getAllPitches } from "@/lib/queries";
import { CompareClient } from "./compare-client";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Compare Pitches — Shark Tank India",
  description: "Pit two pitches against each other — compare asks, deals, valuations, and which Sharks backed them.",
};

export default async function ComparePage() {
  const pitches = await getAllPitches();
  const pitchOptions = pitches.map((p) => ({ slug: p.slug, name: p.name }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-xl animate-fade-in-up">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] text-balance">
          Head to Head
        </h1>
        <p className="mt-2 text-[var(--muted)] text-sm leading-relaxed text-pretty">
          Pick two pitches and compare — who asked more, who got a better deal, and which Sharks bit.
        </p>
      </div>
      <CompareClient allPitches={pitchOptions} />
    </div>
  );
}
