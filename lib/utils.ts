import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAmount(lakhs: number | null): string {
  if (lakhs === null) return "N/A";
  if (lakhs >= 100) return `${(lakhs / 100).toFixed(1)} Cr`;
  return `${lakhs} L`;
}

export function formatEquity(equity: number | null): string {
  if (equity === null) return "N/A";
  return `${equity}%`;
}
