import Image from "next/image";
import Link from "next/link";
import type { SharkWithStats } from "@/lib/types";

export function SharkCard({ shark }: { shark: SharkWithStats }) {
  const initials = shark.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <Link href={`/sharks/${shark.slug}`} className="block group pressable">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 card-shadow hover-lift">
        <div className="flex items-center gap-4">
          {shark.photoUrl ? (
            <Image
              src={shark.photoUrl}
              alt={shark.name}
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 rounded-xl object-cover img-outline"
            />
          ) : (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-100 dark:bg-accent-900/30 text-sm font-bold text-accent-600 dark:text-accent-500">
              {initials}
            </div>
          )}
          <div className="min-w-0">
            <h3 className="text-base font-bold text-[var(--foreground)] group-hover:text-accent-600 dark:group-hover:text-accent-500 transition-colors duration-150 truncate">
              {shark.name}
            </h3>
            <div className="flex items-center gap-3 mt-0.5 text-xs font-mono text-[var(--muted)] tabular-nums">
              <span className="text-gold-600 dark:text-gold-400 font-semibold">{shark.totalDeals} deals</span>
              {shark.avgEquity !== null && (
                <>
                  <span className="text-[var(--border)]">/</span>
                  <span>~{shark.avgEquity.toFixed(1)}% avg eq</span>
                </>
              )}
            </div>
          </div>
        </div>
        {shark.sectors.length > 0 && (
          <div className="mt-4 pt-3 border-t border-[var(--border)] flex flex-wrap gap-1.5">
            {shark.sectors.slice(0, 4).map((sector) => (
              <span
                key={sector}
                className="rounded-full bg-[var(--subtle)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
              >
                {sector}
              </span>
            ))}
            {shark.sectors.length > 4 && (
              <span className="rounded-full bg-[var(--subtle)] px-2.5 py-0.5 text-xs text-[var(--muted)]">
                +{shark.sectors.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
