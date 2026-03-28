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
  accent: "#1565c0",
  accentLight: "#fbbf24",
  muted: "#64748b",
  border: "#e2e8f0",
};

function ChartSection({
  title,
  children,
  delay = 0,
}: {
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <section
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8 card-shadow animate-fade-in-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-6">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function StatsCharts({ data }: { data: StatsData }) {
  return (
    <div className="space-y-6">
      {/* Row 1: Bar chart + Pie charts */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6">
        <ChartSection title="Where Sharks Invest" delay={0}>
          <div className="h-[380px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.dealsBySector}>
                <XAxis
                  dataKey="sector"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  tick={{ fontSize: 11, fill: COLORS.muted }}
                  axisLine={{ stroke: COLORS.border }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: COLORS.muted }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "0.75rem",
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                    fontSize: "0.8125rem",
                    boxShadow: "0 8px 30px -12px rgba(0,0,0,0.1)",
                  }}
                />
                <Legend
                  wrapperStyle={{ fontSize: "0.75rem", color: COLORS.muted }}
                />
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
        </ChartSection>

        <ChartSection title="Deal vs No Deal by Season" delay={80}>
          <div className="grid grid-cols-2 gap-5">
            {data.dealRatioPerSeason.map((season) => {
              const total = season.deals + season.noDeals;
              const pieData = [
                { name: "Deal", value: season.deals },
                { name: "No Deal", value: season.noDeals },
              ];
              return (
                <div key={season.season} className="text-center">
                  <p className="text-xs font-mono text-[var(--muted)] mb-2 tabular-nums">
                    Season {season.season}
                  </p>
                  <div className="h-[120px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={28}
                          outerRadius={48}
                          dataKey="value"
                          strokeWidth={0}
                        >
                          <Cell fill={COLORS.deal} />
                          <Cell fill={COLORS.noDeal} />
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            borderRadius: "0.75rem",
                            border: "1px solid var(--border)",
                            background: "var(--surface)",
                            fontSize: "0.75rem",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="text-xs font-mono text-[var(--muted)] mt-1 tabular-nums">
                    {season.deals}/{total}
                  </p>
                </div>
              );
            })}
          </div>
        </ChartSection>
      </div>

      {/* Row 2: Line chart + Top deals */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-6">
        <ChartSection title="Valuations Are Getting Bigger" delay={160}>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.avgValuationBySeason}>
                <XAxis
                  dataKey="season"
                  tickFormatter={(v) => `S${v}`}
                  tick={{ fontSize: 11, fill: COLORS.muted }}
                  axisLine={{ stroke: COLORS.border }}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={(v) => `${v} Cr`}
                  tick={{ fontSize: 11, fill: COLORS.muted }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => [
                    `${Number(value).toFixed(1)} Cr`,
                    "Avg Valuation",
                  ]}
                  labelFormatter={(label) => `Season ${label}`}
                  contentStyle={{
                    borderRadius: "0.75rem",
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                    fontSize: "0.8125rem",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="avgValuation"
                  stroke={COLORS.accent}
                  strokeWidth={2.5}
                  dot={{
                    r: 4,
                    fill: COLORS.accent,
                    stroke: "var(--surface)",
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 6,
                    fill: COLORS.accent,
                    stroke: "var(--surface)",
                    strokeWidth: 2,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartSection>

        {data.topDeals.length > 0 && (
          <ChartSection title="Biggest Cheques in the Tank" delay={240}>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data.topDeals.map((d) => ({
                    name: d.name,
                    valuation: d.dealValuation,
                  }))}
                  layout="vertical"
                >
                  <XAxis
                    type="number"
                    tickFormatter={(v) => `${v} Cr`}
                    tick={{ fontSize: 11, fill: COLORS.muted }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={130}
                    tick={{ fontSize: 11, fill: COLORS.muted }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(value) => [
                      `${Number(value)} Cr`,
                      "Valuation",
                    ]}
                    contentStyle={{
                      borderRadius: "0.75rem",
                      border: "1px solid var(--border)",
                      background: "var(--surface)",
                      fontSize: "0.8125rem",
                    }}
                  />
                  <Bar
                    dataKey="valuation"
                    fill={COLORS.accent}
                    radius={[0, 6, 6, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartSection>
        )}
      </div>
    </div>
  );
}
