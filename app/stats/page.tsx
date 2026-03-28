import { getStats } from "@/lib/queries";
import { StatsCharts } from "./stats-charts";

export const metadata = {
  title: "The Numbers — Shark Tank India",
  description: "Shark Tank India by the numbers — deal rates, sector breakdowns, valuation trends, and the biggest deals.",
};

export const dynamic = "force-dynamic";

export default async function StatsPage() {
  const stats = await getStats();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-xl animate-fade-in-up">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] text-balance">
          The Numbers Behind the Tank
        </h1>
        <p className="mt-2 text-[var(--muted)] text-sm leading-relaxed text-pretty">
          How the Sharks invest — deal rates, sector bets, valuation trends, and the biggest cheques written.
        </p>
      </div>
      <StatsCharts data={stats} />
    </div>
  );
}
