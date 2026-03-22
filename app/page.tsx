import Link from "next/link";
import { getFeaturedPitches } from "@/lib/queries";
import { PitchCard } from "@/components/ui/pitch-card";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featured = await getFeaturedPitches();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <section className="py-16 sm:py-24 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          Shark Tank India Explorer
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Every pitch, every deal, every shark. Search, filter, compare, and
          analyze all seasons of Shark Tank India.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/pitches"
            className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700 transition-colors"
          >
            Browse Pitches
          </Link>
          <Link
            href="/sharks"
            className="rounded-lg border border-gray-300 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
          >
            View Sharks
          </Link>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="pb-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Top Deals
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((pitch) => (
              <PitchCard key={pitch.id} pitch={pitch} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
