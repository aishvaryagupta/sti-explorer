"use client";

import { useState, useEffect } from "react";
import type { PitchWithSharks } from "@/lib/types";
import { formatAmount, formatEquity, cn } from "@/lib/utils";

type CompareClientProps = {
  allPitches: { slug: string; name: string }[];
};

const selectClasses =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--foreground)] focus:border-accent-600 focus:outline-none focus:ring-2 focus:ring-accent-600/20 transition-[border-color,box-shadow] duration-150 ease-[var(--ease-out)]";

export function CompareClient({ allPitches }: CompareClientProps) {
  const [leftSlug, setLeftSlug] = useState("");
  const [rightSlug, setRightSlug] = useState("");
  const [leftPitch, setLeftPitch] = useState<PitchWithSharks | null>(null);
  const [rightPitch, setRightPitch] = useState<PitchWithSharks | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!leftSlug && !rightSlug) {
      setLeftPitch(null);
      setRightPitch(null);
      return;
    }

    const slugs = [leftSlug, rightSlug].filter(Boolean).join(",");
    if (!slugs) return;

    setLoading(true);
    setError(null);

    fetch(`/api/pitches?ids=${slugs}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch pitches (${res.status})`);
        return res.json();
      })
      .then((data: PitchWithSharks[]) => {
        setLeftPitch(data.find((p) => p.slug === leftSlug) ?? null);
        setRightPitch(data.find((p) => p.slug === rightSlug) ?? null);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Failed to load pitches");
      })
      .finally(() => setLoading(false));
  }, [leftSlug, rightSlug]);

  function renderColumn(pitch: PitchWithSharks | null) {
    if (!pitch) {
      return (
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <div className="h-10 w-10 rounded-xl bg-[var(--subtle)] flex items-center justify-center mb-3">
            <svg className="h-5 w-5 text-[var(--muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
            </svg>
          </div>
          <p className="text-sm text-[var(--muted)]">Select a pitch above</p>
        </div>
      );
    }

    return (
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold tracking-tight text-[var(--foreground)]">
            {pitch.name}
          </h2>
          <span
            className={cn(
              "shrink-0 px-2.5 py-0.5 rounded-full text-xs font-semibold",
              pitch.status === "deal"
                ? "bg-deal-light text-deal dark:bg-deal-dark/20 dark:text-emerald-400"
                : "bg-nodeal-light text-nodeal dark:bg-nodeal-dark/20 dark:text-red-400"
            )}
          >
            {pitch.status === "deal" ? "Deal" : "No Deal"}
          </span>
        </div>
        <p className="text-sm text-[var(--muted)]">
          {pitch.founder} &middot; {pitch.sector} &middot; S{pitch.season}
        </p>

        <div className="border-t border-[var(--border)] pt-4">
          <table className="w-full text-sm">
            <tbody>
              <Row label="Ask Amount" value={formatAmount(pitch.askAmount)} />
              <Row label="Ask Equity" value={formatEquity(pitch.askEquity)} />
              <Row
                label="Ask Valuation"
                value={
                  pitch.askValuation ? `${pitch.askValuation} Cr` : "---"
                }
              />
              {pitch.status === "deal" && (
                <>
                  <tr>
                    <td colSpan={2} className="pt-3 pb-1">
                      <div className="border-t border-[var(--border)]" />
                    </td>
                  </tr>
                  <Row
                    label="Deal Amount"
                    value={formatAmount(pitch.dealAmount)}
                    highlight
                  />
                  <Row
                    label="Deal Equity"
                    value={formatEquity(pitch.dealEquity)}
                    highlight
                  />
                  <Row
                    label="Deal Valuation"
                    value={
                      pitch.dealValuation
                        ? `${pitch.dealValuation} Cr`
                        : "---"
                    }
                    highlight
                  />
                </>
              )}
            </tbody>
          </table>
        </div>

        {pitch.sharks.length > 0 && (
          <div className="border-t border-[var(--border)] pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-2">
              Sharks
            </p>
            <div className="flex flex-wrap gap-1.5">
              {pitch.sharks.map((s) => (
                <span
                  key={s.id}
                  className="rounded-full bg-accent-100 dark:bg-accent-900/20 px-2.5 py-0.5 text-xs font-medium text-accent-700 dark:text-accent-500"
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up" style={{ animationDelay: "100ms" }}>
      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <select
          value={leftSlug}
          onChange={(e) => setLeftSlug(e.target.value)}
          className={selectClasses}
        >
          <option value="">Select first pitch...</option>
          {allPitches.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>
        <select
          value={rightSlug}
          onChange={(e) => setRightSlug(e.target.value)}
          className={selectClasses}
        >
          <option value="">Select second pitch...</option>
          {allPitches.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {/* Error state */}
      {error && (
        <div className="rounded-2xl border border-nodeal/20 bg-nodeal-light dark:bg-nodeal-dark/10 p-6 text-center mb-8">
          <p className="text-sm font-medium text-nodeal dark:text-red-400">
            {error}
          </p>
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[0, 1].map((i) => (
            <div key={i} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="skeleton h-6 w-40 mb-3" />
              <div className="skeleton h-4 w-56 mb-6" />
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, j) => (
                  <div key={j} className="flex justify-between">
                    <div className="skeleton h-4 w-24" />
                    <div className="skeleton h-4 w-16" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Comparison columns */}
      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 card-shadow">
            {renderColumn(leftPitch)}
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 card-shadow">
            {renderColumn(rightPitch)}
          </div>
        </div>
      )}
    </div>
  );
}

function Row({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <tr>
      <td className="py-1.5 text-[var(--muted)] text-sm">{label}</td>
      <td
        className={cn(
          "py-1.5 text-right font-mono text-sm font-semibold tabular-nums",
          highlight
            ? "text-deal dark:text-emerald-400"
            : "text-[var(--foreground)]"
        )}
      >
        {value}
      </td>
    </tr>
  );
}
