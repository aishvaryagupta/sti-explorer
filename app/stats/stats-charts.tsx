"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";
import type { StatsData } from "@/lib/types";

const COLORS = {
  deal: "#16a34a",
  noDeal: "#dc2626",
  brand: "#3b82f6",
};

export function StatsCharts({ data }: { data: StatsData }) {
  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Deals by Sector
        </h2>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.dealsBySector}>
              <XAxis
                dataKey="sector"
                angle={-45}
                textAnchor="end"
                height={80}
                tick={{ fontSize: 12 }}
              />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="deals"
                fill={COLORS.deal}
                name="Deals"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="noDeals"
                fill={COLORS.noDeal}
                name="No Deal"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Deal Ratio by Season
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {data.dealRatioPerSeason.map((season) => {
            const total = season.deals + season.noDeals;
            const pieData = [
              { name: "Deal", value: season.deals },
              { name: "No Deal", value: season.noDeals },
            ];
            return (
              <div key={season.season} className="text-center">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                  Season {season.season}
                </p>
                <div className="h-[150px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={30}
                        outerRadius={55}
                        dataKey="value"
                      >
                        <Cell fill={COLORS.deal} />
                        <Cell fill={COLORS.noDeal} />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {season.deals}/{total} deals
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Average Deal Valuation by Season
        </h2>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.avgValuationBySeason}>
              <XAxis
                dataKey="season"
                tickFormatter={(v) => `S${v}`}
              />
              <YAxis
                tickFormatter={(v) => `${v} Cr`}
              />
              <Tooltip
                formatter={(value) => [`${Number(value).toFixed(1)} Cr`, "Avg Valuation"]}
                labelFormatter={(label) => `Season ${label}`}
              />
              <Line
                type="monotone"
                dataKey="avgValuation"
                stroke={COLORS.brand}
                strokeWidth={2}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {data.topDeals.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Top 10 Deals by Valuation
          </h2>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data.topDeals.map((d) => ({
                  name: d.name,
                  valuation: d.dealValuation,
                }))}
                layout="vertical"
              >
                <XAxis type="number" tickFormatter={(v) => `${v} Cr`} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={140}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip
                  formatter={(value) => [`${Number(value)} Cr`, "Valuation"]}
                />
                <Bar
                  dataKey="valuation"
                  fill={COLORS.brand}
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}
    </div>
  );
}
