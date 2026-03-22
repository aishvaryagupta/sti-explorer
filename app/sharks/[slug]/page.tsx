import { notFound } from "next/navigation";
import Image from "next/image";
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

  const initials = shark.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  const statItems = [
    { value: String(shark.totalDeals), label: "Deals" },
    {
      value: shark.avgEquity !== null ? `${shark.avgEquity.toFixed(1)}%` : "---",
      label: "Avg Equity",
    },
    { value: String(shark.sectors.length), label: "Sectors" },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-8 animate-fade-in-up">
        <Link
          href="/sharks"
          className="text-sm text-accent-700 dark:text-accent-500 hover:underline underline-offset-4"
        >
          All Sharks
        </Link>
      </nav>

      {/* Profile header */}
      <div className="flex items-center gap-5 mb-8 animate-fade-in-up" style={{ animationDelay: "80ms" }}>
        {shark.photoUrl ? (
          <Image
            src={shark.photoUrl}
            alt={shark.name}
            width={72}
            height={72}
            className="h-[72px] w-[72px] shrink-0 rounded-2xl object-cover img-outline"
          />
        ) : (
          <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-2xl bg-accent-100 dark:bg-accent-900/30 text-2xl font-bold text-accent-700 dark:text-accent-500">
            {initials}
          </div>
        )}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] text-balance">
            {shark.name}
          </h1>
          {shark.bio && (
            <p className="mt-1.5 text-[var(--muted)] max-w-lg leading-relaxed text-sm text-pretty">
              {shark.bio}
            </p>
          )}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-10 animate-fade-in-up" style={{ animationDelay: "160ms" }}>
        {statItems.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-center card-shadow"
          >
            <p className="text-2xl font-bold font-mono tracking-tight text-[var(--foreground)] tabular-nums">
              {stat.value}
            </p>
            <p className="mt-0.5 text-xs text-[var(--muted)]">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Sectors */}
      {shark.sectors.length > 0 && (
        <div className="mb-10 animate-fade-in-up" style={{ animationDelay: "240ms" }}>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-3">
            Sectors
          </h2>
          <div className="flex flex-wrap gap-2">
            {shark.sectors.map((sector) => (
              <span
                key={sector}
                className="rounded-full bg-accent-100 dark:bg-accent-900/20 px-3 py-1 text-sm text-accent-700 dark:text-accent-500"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Deals */}
      {shark.deals.length > 0 && (
        <section className="animate-fade-in-up" style={{ animationDelay: "320ms" }}>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-4">
            Deals ({shark.deals.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {shark.deals.map((deal) => (
              <PitchCard key={deal.id} pitch={deal} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
