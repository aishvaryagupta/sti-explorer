"use client";

import { useState, useEffect } from "react";
import type { PitchWithSharks } from "@/lib/types";
import { formatAmount, formatEquity, cn } from "@/lib/utils";

type CompareClientProps = {
  allPitches: { slug: string; name: string }[];
};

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
        <div className="flex items-center justify-center h-64 text-gray-400 dark:text-gray-600">
          Select a pitch
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            {pitch.name}
          </h2>
          <span
            className={cn(
              "px-2 py-1 rounded-full text-xs font-semibold",
              pitch.status === "deal"
                ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
            )}
          >
            {pitch.status === "deal" ? "Deal" : "No Deal"}
          </span>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {pitch.founder} &middot; {pitch.sector} &middot; S{pitch.season}
        </p>
        <table className="w-full text-sm">
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            <Row label="Ask Amount" value={formatAmount(pitch.askAmount)} />
            <Row label="Ask Equity" value={formatEquity(pitch.askEquity)} />
            <Row label="Ask Valuation" value={pitch.askValuation ? `${pitch.askValuation} Cr` : "N/A"} />
            {pitch.status === "deal" && (
              <>
                <Row label="Deal Amount" value={formatAmount(pitch.dealAmount)} highlight />
                <Row label="Deal Equity" value={formatEquity(pitch.dealEquity)} highlight />
                <Row label="Deal Valuation" value={pitch.dealValuation ? `${pitch.dealValuation} Cr` : "N/A"} highlight />
              </>
            )}
          </tbody>
        </table>
        {pitch.sharks.length > 0 && (
          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
              Sharks
            </p>
            <div className="flex flex-wrap gap-1">
              {pitch.sharks.map((s) => (
                <span
                  key={s.id}
                  className="rounded-full bg-brand-100 dark:bg-brand-900/30 px-2 py-0.5 text-xs text-brand-700 dark:text-brand-500"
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
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <select
          value={leftSlug}
          onChange={(e) => setLeftSlug(e.target.value)}
          className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-gray-100"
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
          className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-gray-100"
        >
          <option value="">Select second pitch...</option>
          {allPitches.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p className="text-center text-red-600 dark:text-red-400 py-8">
          {error}
        </p>
      )}

      {loading && (
        <p className="text-center text-gray-500 dark:text-gray-400 py-8">
          Loading...
        </p>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-5">
            {renderColumn(leftPitch)}
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-5">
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
      <td className="py-2 text-gray-500 dark:text-gray-400">{label}</td>
      <td
        className={cn(
          "py-2 text-right font-mono font-semibold",
          highlight
            ? "text-deal"
            : "text-gray-900 dark:text-gray-100"
        )}
      >
        {value}
      </td>
    </tr>
  );
}
