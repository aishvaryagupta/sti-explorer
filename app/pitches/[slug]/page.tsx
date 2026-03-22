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
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-8 animate-fade-in-up">
        <Link
          href="/pitches"
          className="text-sm text-accent-700 dark:text-accent-500 hover:underline underline-offset-4"
        >
          All Pitches
        </Link>
      </nav>

      {/* Header */}
      <div className="animate-fade-in-up" style={{ animationDelay: "80ms" }}>
        <div className="flex items-start justify-between gap-4 mb-2">
          <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] text-balance">
            {pitch.name}
          </h1>
          <span
            className={`shrink-0 mt-1 px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${
              pitch.status === "deal"
                ? "bg-deal-light text-deal dark:bg-deal-dark/20 dark:text-emerald-400"
                : "bg-nodeal-light text-nodeal dark:bg-nodeal-dark/20 dark:text-red-400"
            }`}
          >
            {pitch.status === "deal" ? "Deal" : "No Deal"}
          </span>
        </div>
        <p className="text-lg text-[var(--muted)]">
          by {pitch.founder}
        </p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-5 mb-8 animate-fade-in-up" style={{ animationDelay: "160ms" }}>
        <span className="rounded-full bg-[var(--subtle)] border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]">
          Season {pitch.season}
        </span>
        {pitch.episode && (
          <span className="rounded-full bg-[var(--subtle)] border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]">
            Episode {pitch.episode}
          </span>
        )}
        <span className="rounded-full bg-[var(--subtle)] border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]">
          {pitch.sector}
        </span>
        {pitch.currentStatus && (
          <span className="rounded-full bg-[var(--subtle)] border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)] capitalize">
            {pitch.currentStatus.replace("_", " ")}
          </span>
        )}
      </div>

      {/* Description */}
      {pitch.description && (
        <p className="text-[var(--muted)] leading-relaxed max-w-[65ch] mb-10 text-pretty animate-fade-in-up" style={{ animationDelay: "240ms" }}>
          {pitch.description}
        </p>
      )}

      {/* Ask / Deal cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 animate-fade-in-up" style={{ animationDelay: "320ms" }}>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 card-shadow">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-4">
            Ask
          </h2>
          <dl className="space-y-3 font-mono text-sm tabular-nums">
            <div className="flex justify-between">
              <dt className="text-[var(--muted)]">Amount</dt>
              <dd className="font-semibold text-[var(--foreground)]">
                {formatAmount(pitch.askAmount)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[var(--muted)]">Equity</dt>
              <dd className="font-semibold text-[var(--foreground)]">
                {formatEquity(pitch.askEquity)}
              </dd>
            </div>
            {pitch.askValuation && (
              <div className="flex justify-between">
                <dt className="text-[var(--muted)]">Valuation</dt>
                <dd className="font-semibold text-[var(--foreground)]">
                  {formatAmount(pitch.askValuation * 100)} Cr
                </dd>
              </div>
            )}
          </dl>
        </div>

        {pitch.status === "deal" && (
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/50 dark:bg-emerald-950/20 p-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-deal dark:text-emerald-400 mb-4">
              Deal
            </h2>
            <dl className="space-y-3 font-mono text-sm tabular-nums">
              <div className="flex justify-between">
                <dt className="text-deal/70 dark:text-emerald-400/70">Amount</dt>
                <dd className="font-semibold text-deal dark:text-emerald-300">
                  {formatAmount(pitch.dealAmount)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-deal/70 dark:text-emerald-400/70">Equity</dt>
                <dd className="font-semibold text-deal dark:text-emerald-300">
                  {formatEquity(pitch.dealEquity)}
                </dd>
              </div>
              {pitch.dealValuation && (
                <div className="flex justify-between">
                  <dt className="text-deal/70 dark:text-emerald-400/70">Valuation</dt>
                  <dd className="font-semibold text-deal dark:text-emerald-300">
                    {pitch.dealValuation} Cr
                  </dd>
                </div>
              )}
              {pitch.dealDebt !== null && pitch.dealDebt > 0 && (
                <div className="flex justify-between">
                  <dt className="text-deal/70 dark:text-emerald-400/70">Debt</dt>
                  <dd className="font-semibold text-deal dark:text-emerald-300">
                    {formatAmount(pitch.dealDebt)}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        )}
      </div>

      {/* Sharks */}
      {pitch.sharks.length > 0 && (
        <section className="mb-10 animate-fade-in-up" style={{ animationDelay: "400ms" }}>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-4">
            Sharks in the Deal
          </h2>
          <div className="flex flex-wrap gap-2">
            {pitch.sharks.map((shark) => (
              <Link
                key={shark.id}
                href={`/sharks/${shark.slug}`}
                className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 hover:bg-[var(--subtle)] transition-colors duration-150 pressable"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-100 dark:bg-accent-900/30 text-[10px] font-bold text-accent-700 dark:text-accent-500">
                  {shark.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <span className="text-sm font-medium text-[var(--foreground)]">
                  {shark.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Website link */}
      {pitch.website && (
        <a
          href={pitch.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-700 dark:text-accent-500 hover:underline underline-offset-4"
        >
          Visit Website
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
          </svg>
        </a>
      )}
    </div>
  );
}
