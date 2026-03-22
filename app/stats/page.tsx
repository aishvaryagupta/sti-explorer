import { getStats } from "@/lib/queries";
import { StatsCharts } from "./stats-charts";

export const metadata = {
  title: "Stats Dashboard",
  description: "Shark Tank India statistics — deals by sector, deal ratios, valuation trends, and top deals.",
};

export const dynamic = "force-dynamic";

export default async function StatsPage() {
  const stats = await getStats();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-xl animate-fade-in-up">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] text-balance">
          Stats Dashboard
        </h1>
        <p className="mt-2 text-[var(--muted)] text-sm leading-relaxed text-pretty">
          Deal patterns, sector breakdowns, valuation trends, and the biggest deals across all seasons.
        </p>
      </div>
      <StatsCharts data={stats} />
    </div>
  );
}
