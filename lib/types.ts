import type { InferSelectModel } from "drizzle-orm";
import type { companies, sharks, dealSharks, episodes } from "@/db/schema";

export type Company = InferSelectModel<typeof companies>;
export type Shark = InferSelectModel<typeof sharks>;
export type DealShark = InferSelectModel<typeof dealSharks>;
export type Episode = InferSelectModel<typeof episodes>;

export type PitchWithSharks = Company & {
  sharks: Shark[];
  sonyLivUrl: string | null;
};

export type SharkWithStats = Shark & {
  totalDeals: number;
  avgEquity: number | null;
  sectors: string[];
};

export type PitchFilters = {
  season?: number;
  sector?: string;
  status?: string;
  search?: string;
};

export type StatsData = {
  dealsBySector: { sector: string; deals: number; noDeals: number }[];
  dealRatioPerSeason: { season: number; deals: number; noDeals: number }[];
  avgValuationBySeason: { season: number; avgValuation: number }[];
  topDeals: Company[];
};
