import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllPitches, getPitchBySlug } from "@/lib/queries";
import { formatAmount, formatEquity } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  try {
    const pitches = await getAllPitches();
    return pitches.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pitch = await getPitchBySlug(slug);
  if (!pitch) return {};

  return {
    title: `${pitch.name} — Shark Tank India S${pitch.season}`,
    description: `${pitch.founder} pitched ${pitch.name} for ${formatAmount(pitch.askAmount)} at ${formatEquity(pitch.askEquity)} equity. ${pitch.status === "deal" ? "Got a deal!" : "No deal."}`,
  };
}

export default async function PitchDetailPage({ params }: Props) {
  const { slug } = await params;
  const pitch = await getPitchBySlug(slug);
  if (!pitch) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href="/pitches"
          className="text-sm text-brand-600 dark:text-brand-500 hover:underline"
        >
          &larr; All Pitches
        </Link>
      </div>

      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            {pitch.name}
          </h1>
          <p className="mt-1 text-lg text-gray-600 dark:text-gray-400">
            by {pitch.founder}
          </p>
        </div>
        <span
          className={`mt-1 px-3 py-1.5 rounded-full text-sm font-semibold ${
            pitch.status === "deal"
              ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
              : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
          }`}
        >
          {pitch.status === "deal" ? "Deal" : "No Deal"}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-6 text-sm text-gray-500 dark:text-gray-400">
        <span className="rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1">
          Season {pitch.season}
        </span>
        {pitch.episode && (
          <span className="rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1">
            Episode {pitch.episode}
          </span>
        )}
        <span className="rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1">
          {pitch.sector}
        </span>
        {pitch.currentStatus && (
          <span className="rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1 capitalize">
            {pitch.currentStatus.replace("_", " ")}
          </span>
        )}
      </div>

      {pitch.description && (
        <p className="text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
          {pitch.description}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-5">
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
            Ask
          </h2>
          <dl className="space-y-2 font-mono text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-600 dark:text-gray-400">Amount</dt>
              <dd className="font-semibold text-gray-900 dark:text-gray-100">
                {formatAmount(pitch.askAmount)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-600 dark:text-gray-400">Equity</dt>
              <dd className="font-semibold text-gray-900 dark:text-gray-100">
                {formatEquity(pitch.askEquity)}
              </dd>
            </div>
            {pitch.askValuation && (
              <div className="flex justify-between">
                <dt className="text-gray-600 dark:text-gray-400">Valuation</dt>
                <dd className="font-semibold text-gray-900 dark:text-gray-100">
                  {formatAmount(pitch.askValuation * 100)} Cr
                </dd>
              </div>
            )}
          </dl>
        </div>

        {pitch.status === "deal" && (
          <div className="rounded-xl border border-green-200 dark:border-green-900/50 bg-green-50/50 dark:bg-green-900/10 p-5">
            <h2 className="text-sm font-medium text-green-700 dark:text-green-400 mb-3">
              Deal
            </h2>
            <dl className="space-y-2 font-mono text-sm">
              <div className="flex justify-between">
                <dt className="text-green-600 dark:text-green-400">Amount</dt>
                <dd className="font-semibold text-green-800 dark:text-green-300">
                  {formatAmount(pitch.dealAmount)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-green-600 dark:text-green-400">Equity</dt>
                <dd className="font-semibold text-green-800 dark:text-green-300">
                  {formatEquity(pitch.dealEquity)}
                </dd>
              </div>
              {pitch.dealValuation && (
                <div className="flex justify-between">
                  <dt className="text-green-600 dark:text-green-400">
                    Valuation
                  </dt>
                  <dd className="font-semibold text-green-800 dark:text-green-300">
                    {pitch.dealValuation} Cr
                  </dd>
                </div>
              )}
              {pitch.dealDebt !== null && pitch.dealDebt > 0 && (
                <div className="flex justify-between">
                  <dt className="text-green-600 dark:text-green-400">Debt</dt>
                  <dd className="font-semibold text-green-800 dark:text-green-300">
                    {formatAmount(pitch.dealDebt)}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        )}
      </div>

      {pitch.sharks.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Sharks in the Deal
          </h2>
          <div className="flex flex-wrap gap-3">
            {pitch.sharks.map((shark) => (
              <Link
                key={shark.id}
                href={`/sharks/${shark.slug}`}
                className="flex items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-800 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/30 text-xs font-bold text-brand-700 dark:text-brand-500">
                  {shark.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {shark.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {pitch.website && (
        <a
          href={pitch.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm text-brand-600 dark:text-brand-500 hover:underline"
        >
          Visit Website &rarr;
        </a>
      )}
    </div>
  );
}
