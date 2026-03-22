import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllSharks, getSharkBySlug } from "@/lib/queries";
import { PitchCard } from "@/components/ui/pitch-card";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  try {
    const sharks = await getAllSharks();
    return sharks.map((s) => ({ slug: s.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const shark = await getSharkBySlug(slug);
  if (!shark) return {};

  return {
    title: `${shark.name} — Shark Tank India`,
    description: `${shark.name} has made ${shark.totalDeals} deals on Shark Tank India across ${shark.sectors.join(", ")} sectors.`,
  };
}

export default async function SharkProfilePage({ params }: Props) {
  const { slug } = await params;
  const shark = await getSharkBySlug(slug);
  if (!shark) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href="/sharks"
          className="text-sm text-brand-600 dark:text-brand-500 hover:underline"
        >
          &larr; All Sharks
        </Link>
      </div>

      <div className="flex items-center gap-6 mb-8">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/30 text-3xl font-bold text-brand-700 dark:text-brand-500">
          {shark.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            {shark.name}
          </h1>
          {shark.bio && (
            <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-lg">
              {shark.bio}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-4 text-center">
          <p className="text-2xl font-bold font-mono text-gray-900 dark:text-gray-100">
            {shark.totalDeals}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Deals</p>
        </div>
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-4 text-center">
          <p className="text-2xl font-bold font-mono text-gray-900 dark:text-gray-100">
            {shark.avgEquity !== null ? `${shark.avgEquity.toFixed(1)}%` : "—"}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Avg Equity</p>
        </div>
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-4 text-center">
          <p className="text-2xl font-bold font-mono text-gray-900 dark:text-gray-100">
            {shark.sectors.length}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Sectors</p>
        </div>
      </div>

      {shark.sectors.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
            Sectors
          </h2>
          <div className="flex flex-wrap gap-2">
            {shark.sectors.map((sector) => (
              <span
                key={sector}
                className="rounded-full bg-brand-100 dark:bg-brand-900/30 px-3 py-1 text-sm text-brand-700 dark:text-brand-500"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>
      )}

      {shark.deals.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Deals ({shark.deals.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {shark.deals.map((deal) => (
              <PitchCard key={deal.id} pitch={deal} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
