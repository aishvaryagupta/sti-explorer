import Link from "next/link";
import type { SharkWithStats } from "@/lib/types";

export function SharkCard({ shark }: { shark: SharkWithStats }) {
  return (
    <Link href={`/sharks/${shark.slug}`} className="block group">
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-5 transition-shadow hover:shadow-md dark:hover:shadow-gray-800/50 text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/30 text-2xl font-bold text-brand-700 dark:text-brand-500">
          {shark.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 group-hover:text-brand-600 dark:group-hover:text-brand-500 transition-colors">
          {shark.name}
        </h3>
        <div className="mt-2 flex items-center justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <span className="font-mono">{shark.totalDeals} deals</span>
          {shark.avgEquity !== null && (
            <span className="font-mono">
              ~{shark.avgEquity.toFixed(1)}% avg equity
            </span>
          )}
        </div>
        {shark.sectors.length > 0 && (
          <div className="mt-3 flex flex-wrap justify-center gap-1">
            {shark.sectors.slice(0, 4).map((sector) => (
              <span
                key={sector}
                className="rounded-full bg-gray-100 dark:bg-gray-800 px-2 py-0.5 text-xs text-gray-600 dark:text-gray-400"
              >
                {sector}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
