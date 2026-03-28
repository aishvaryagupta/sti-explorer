import Link from "next/link";
import { getFeaturedPitches, getHeroStats } from "@/lib/queries";
import { PitchCard } from "@/components/ui/pitch-card";
import { formatAmount } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [featured, stats] = await Promise.all([
    getFeaturedPitches(),
    getHeroStats(),
  ]);

  const heroStats = [
    { value: stats.totalPitches.toLocaleString(), label: "Pitches" },
    { value: stats.totalDeals.toLocaleString(), label: "Deals Made" },
    { value: stats.totalSharks.toLocaleString(), label: "Sharks" },
    { value: stats.totalSeasons.toLocaleString(), label: "Seasons" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Hero — asymmetric split */}
      <section className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 md:gap-16 py-16 md:py-24 items-center">
        <div className="animate-fade-in-up">
          <p className="text-sm font-semibold text-gold-500 dark:text-gold-400 tracking-wide uppercase mb-4">
            Every Pitch. Every Deal. Every Shark.
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--foreground)] leading-[1.1] text-balance">
            Shark Tank India
            <br />
            <span className="text-accent-600 dark:text-accent-500">Explorer</span>
          </h1>
          <p className="mt-5 text-lg text-[var(--muted)] max-w-[50ch] leading-relaxed text-pretty">
            The ultimate database of Shark Tank India pitches.
            Search deals, compare valuations, and track which Sharks
            backed India&apos;s boldest entrepreneurs.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <Link
              href="/pitches"
              className="rounded-xl bg-accent-600 px-6 py-3 text-sm font-semibold text-white hover:bg-accent-700 transition-colors duration-150 btn-lift"
            >
              Explore Pitches
            </Link>
            <Link
              href="/sharks"
              className="rounded-xl border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--subtle)] transition-colors duration-150 btn-lift"
            >
              Meet the Sharks
            </Link>
          </div>
        </div>

        {/* Stats grid — right side */}
        <div className="grid grid-cols-2 gap-4 stagger-children">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 card-shadow"
            >
              <p className="text-3xl font-bold font-mono tracking-tight text-[var(--foreground)] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured deals */}
      {featured.length > 0 && (
        <section className="pb-16 md:pb-24 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)] text-balance">
                Biggest Deals in the Tank
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)] text-pretty">
                The highest-valued deals that made it past the Sharks
              </p>
            </div>
            <Link
              href="/pitches?status=deal"
              className="hidden sm:inline-flex text-sm font-semibold text-accent-600 dark:text-accent-500 hover:underline underline-offset-4"
            >
              View all deals
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 stagger-children">
            {featured.map((pitch) => (
              <PitchCard key={pitch.id} pitch={pitch} />
            ))}
          </div>
          <Link
            href="/pitches?status=deal"
            className="sm:hidden inline-flex mt-6 text-sm font-semibold text-accent-600 dark:text-accent-500 hover:underline underline-offset-4"
          >
            View all deals
          </Link>
        </section>
      )}
    </div>
  );
}
