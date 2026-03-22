import { getStats } from "@/lib/queries";
import { StatsCharts } from "./stats-charts";

export const metadata = {
  title: "Stats Dashboard",
  description: "Shark Tank India statistics — deals by sector, deal ratios, valuation trends, and top deals.",
};

// TODO: Switch to `export const revalidate = 86400` (ISR) once Turso DB is configured.
// Using force-dynamic until then because ISR attempts static generation at build time.
export const dynamic = "force-dynamic";

export default async function StatsPage() {
  const stats = await getStats();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">
        Stats Dashboard
      </h1>
      <StatsCharts data={stats} />
    </div>
  );
}
