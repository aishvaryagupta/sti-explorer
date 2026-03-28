import Link from "next/link";
import type { Company } from "@/lib/types";
import { cn, formatAmount, formatEquity } from "@/lib/utils";

export function PitchCard({ pitch }: { pitch: Company }) {
  return (
    <Link href={`/pitches/${pitch.slug}`} className="block group pressable">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 card-shadow hover-lift">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono text-[var(--muted)]">
            S{pitch.season}
            {pitch.episode ? ` / E${pitch.episode}` : ""}
          </span>
          <span
            className={cn(
              "px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider",
              pitch.status === "deal"
                ? "bg-deal-light text-deal dark:bg-deal-dark/20 dark:text-emerald-400"
                : "bg-nodeal-light text-nodeal dark:bg-nodeal-dark/20 dark:text-red-400"
            )}
          >
            {pitch.status === "deal" ? "Deal" : "No Deal"}
          </span>
        </div>
        <h3 className="text-base font-bold text-[var(--foreground)] group-hover:text-accent-600 dark:group-hover:text-accent-500 transition-colors duration-150">
          {pitch.name}
        </h3>
        <p className="text-sm text-[var(--muted)] mt-0.5">
          {pitch.founder}
        </p>
        {pitch.description && (
          <p className="text-sm text-[var(--muted)] mt-2 line-clamp-2 leading-relaxed">
            {pitch.description}
          </p>
        )}
        <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center gap-4 text-xs font-mono text-[var(--muted)] tabular-nums">
          <span>Ask {formatAmount(pitch.askAmount)}</span>
          <span className="text-[var(--border)]">/</span>
          <span>{formatEquity(pitch.askEquity)} eq</span>
        </div>
        {pitch.status === "deal" && pitch.dealAmount && (
          <div className="mt-1.5 flex items-center gap-4 text-xs font-mono font-semibold text-deal dark:text-emerald-400 tabular-nums">
            <span>Deal {formatAmount(pitch.dealAmount)}</span>
            <span className="opacity-40">/</span>
            <span>{formatEquity(pitch.dealEquity)} eq</span>
          </div>
        )}
      </div>
    </Link>
  );
}
