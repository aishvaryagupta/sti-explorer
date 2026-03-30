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
    <>
      {/* Hero — full-bleed underwater background, pulled up behind transparent nav */}
      <section className="relative min-h-[100vh] flex items-center overflow-hidden -mt-16">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/underwater-light-rays.jpg')" }}
        />
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-black/30" />
        {/* Bottom gradient — blends into page background */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#020a14] to-transparent" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full py-24 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 md:gap-16 items-center">
            <div className="animate-fade-in-up">
              <p className="text-sm font-semibold text-gold-400 tracking-wide uppercase mb-4">
                Every Pitch. Every Deal. Every Shark.
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] text-balance">
                Shark Tank India
                <br />
                <span className="text-accent-200">Explorer</span>
              </h1>
              <p className="mt-5 text-lg text-white/70 max-w-[50ch] leading-relaxed text-pretty">
                The ultimate database of Shark Tank India pitches.
                Search deals, compare valuations, and track which Sharks
                backed India&apos;s boldest entrepreneurs.
              </p>
              <div className="mt-8 flex items-center gap-3">
                <Link
                  href="/pitches"
                  className="rounded-xl bg-accent-600 px-6 py-3 text-sm font-semibold text-white hover:bg-accent-500 transition-colors duration-150 btn-lift"
                >
                  Explore Pitches
                </Link>
                <Link
                  href="/sharks"
                  className="rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors duration-150 btn-lift backdrop-blur-sm"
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
                  className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6"
                >
                  <p className="text-3xl font-bold font-mono tracking-tight text-white tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured deals — blended into ocean dark */}
      <div className="hero-blend-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {featured.length > 0 && (
            <section className="pb-16 md:pb-24 pt-8 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
              <div className="flex items-end justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-white text-balance">
                    Biggest Deals in the Tank
                  </h2>
                  <p className="mt-1 text-sm text-white/50 text-pretty">
                    The highest-valued deals that made it past the Sharks
                  </p>
                </div>
                <Link
                  href="/pitches?status=deal"
                  className="hidden sm:inline-flex text-sm font-semibold text-accent-200 hover:text-accent-100 hover:underline underline-offset-4"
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
                className="sm:hidden inline-flex mt-6 text-sm font-semibold text-accent-200 hover:text-accent-100 hover:underline underline-offset-4"
              >
                View all deals
              </Link>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
