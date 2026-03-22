import Link from "next/link";
import type { Company } from "@/lib/types";
import { cn, formatAmount, formatEquity } from "@/lib/utils";

export function PitchCard({ pitch }: { pitch: Company }) {
  return (
    <Link href={`/pitches/${pitch.slug}`} className="block group">
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-5 transition-shadow hover:shadow-md dark:hover:shadow-gray-800/50">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            S{pitch.season}
            {pitch.episode ? ` E${pitch.episode}` : ""}
          </span>
          <span
            className={cn(
              "px-2 py-1 rounded-full text-xs font-medium",
              pitch.status === "deal"
                ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
            )}
          >
            {pitch.status === "deal" ? "Deal" : "No Deal"}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 group-hover:text-brand-600 dark:group-hover:text-brand-500 transition-colors">
          {pitch.name}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {pitch.founder}
        </p>
        {pitch.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">
            {pitch.description}
          </p>
        )}
        <div className="mt-3 flex items-center gap-4 text-sm font-mono text-gray-500 dark:text-gray-400">
          <span>Ask: {formatAmount(pitch.askAmount)}</span>
          <span>Equity: {formatEquity(pitch.askEquity)}</span>
        </div>
        {pitch.status === "deal" && pitch.dealAmount && (
          <div className="mt-1 flex items-center gap-4 text-sm font-mono text-deal">
            <span>Deal: {formatAmount(pitch.dealAmount)}</span>
            <span>Equity: {formatEquity(pitch.dealEquity)}</span>
          </div>
        )}
      </div>
    </Link>
  );
}
