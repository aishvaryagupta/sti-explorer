import { db } from "@/db";
import { companies, sharks, dealSharks, episodes } from "@/db/schema";
import { eq, and, desc, count, avg, sql } from "drizzle-orm";
import type {
  Company,
  PitchWithSharks,
  SharkWithStats,
  PitchFilters,
  StatsData,
} from "./types";

export async function getAllPitches(
  filters?: PitchFilters
): Promise<Company[]> {
  const conditions = [];

  if (filters?.season) {
    conditions.push(eq(companies.season, filters.season));
  }
  if (filters?.sector) {
    conditions.push(eq(companies.sector, filters.sector));
  }
  if (filters?.status) {
    conditions.push(
      eq(companies.status, filters.status as "deal" | "no_deal" | "counter")
    );
  }

  const query = db.select().from(companies);

  if (conditions.length > 0) {
    return query.where(and(...conditions)).orderBy(desc(companies.season));
  }

  return query.orderBy(desc(companies.season));
}

export async function getPitchBySlug(
  slug: string
): Promise<PitchWithSharks | null> {
  const [company] = await db
    .select()
    .from(companies)
    .where(eq(companies.slug, slug))
    .limit(1);

  if (!company) return null;

  const companySharkRows = await db
    .select({ shark: sharks })
    .from(dealSharks)
    .innerJoin(sharks, eq(dealSharks.sharkId, sharks.id))
    .where(eq(dealSharks.companyId, company.id));

  // Look up the SonyLIV episode URL
  let sonyLivUrl: string | null = null;
  if (company.episode != null) {
    const [ep] = await db
      .select({ sonyLivUrl: episodes.sonyLivUrl })
      .from(episodes)
      .where(
        and(
          eq(episodes.season, company.season),
          eq(episodes.episode, company.episode)
        )
      )
      .limit(1);
    sonyLivUrl = ep?.sonyLivUrl ?? null;
  }

  return {
    ...company,
    sharks: companySharkRows.map((row) => row.shark),
    sonyLivUrl,
  };
}

export async function getFeaturedPitches(): Promise<Company[]> {
  return db
    .select()
    .from(companies)
    .where(eq(companies.status, "deal"))
    .orderBy(desc(companies.dealValuation))
    .limit(6);
}

export async function getAllSharks(): Promise<SharkWithStats[]> {
  // Single query for shark stats
  const rows = await db
    .select({
      id: sharks.id,
      slug: sharks.slug,
      name: sharks.name,
      photoUrl: sharks.photoUrl,
      bio: sharks.bio,
      totalDeals: count(dealSharks.id),
      avgEquity: avg(companies.dealEquity),
    })
    .from(sharks)
    .leftJoin(dealSharks, eq(sharks.id, dealSharks.sharkId))
    .leftJoin(companies, eq(dealSharks.companyId, companies.id))
    .groupBy(sharks.id);

  // Single query for all shark-sector pairs (eliminates N+1)
  const allSectorRows = await db
    .selectDistinct({
      sharkId: dealSharks.sharkId,
      sector: companies.sector,
    })
    .from(dealSharks)
    .innerJoin(companies, eq(dealSharks.companyId, companies.id));

  // Group sectors by shark in-memory
  const sectorsByShark = new Map<number, string[]>();
  for (const row of allSectorRows) {
    const sectors = sectorsByShark.get(row.sharkId) ?? [];
    sectors.push(row.sector);
    sectorsByShark.set(row.sharkId, sectors);
  }

  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    photoUrl: row.photoUrl,
    bio: row.bio,
    totalDeals: Number(row.totalDeals),
    avgEquity: row.avgEquity ? Number(row.avgEquity) : null,
    sectors: sectorsByShark.get(row.id) ?? [],
  }));
}

export async function getSharkBySlug(
  slug: string
): Promise<(SharkWithStats & { deals: Company[] }) | null> {
  const [shark] = await db
    .select()
    .from(sharks)
    .where(eq(sharks.slug, slug))
    .limit(1);

  if (!shark) return null;

  const dealRows = await db
    .select({ company: companies })
    .from(dealSharks)
    .innerJoin(companies, eq(dealSharks.companyId, companies.id))
    .where(eq(dealSharks.sharkId, shark.id));

  const deals = dealRows.map((row) => row.company);
  const sectors = [...new Set(deals.map((d) => d.sector))];
  const avgEquity =
    deals.length > 0
      ? deals.reduce((sum, d) => sum + (d.dealEquity ?? 0), 0) / deals.length
      : null;

  return {
    ...shark,
    totalDeals: deals.length,
    avgEquity,
    sectors,
    deals,
  };
}

export async function getStats(): Promise<StatsData> {
  // Deals by sector (SQL aggregation)
  const dealsBySector = await db
    .select({
      sector: companies.sector,
      deals: sql<number>`sum(case when ${companies.status} = 'deal' then 1 else 0 end)`,
      noDeals: sql<number>`sum(case when ${companies.status} != 'deal' then 1 else 0 end)`,
    })
    .from(companies)
    .groupBy(companies.sector);

  // Deal ratio per season (SQL aggregation)
  const dealRatioPerSeason = await db
    .select({
      season: companies.season,
      deals: sql<number>`sum(case when ${companies.status} = 'deal' then 1 else 0 end)`,
      noDeals: sql<number>`sum(case when ${companies.status} != 'deal' then 1 else 0 end)`,
    })
    .from(companies)
    .groupBy(companies.season)
    .orderBy(companies.season);

  // Avg valuation by season (SQL aggregation, deals only)
  const avgValuationBySeason = await db
    .select({
      season: companies.season,
      avgValuation: sql<number>`avg(${companies.dealValuation})`,
    })
    .from(companies)
    .where(
      and(
        eq(companies.status, "deal"),
        sql`${companies.dealValuation} is not null`
      )
    )
    .groupBy(companies.season)
    .orderBy(companies.season);

  // Top 10 deals by valuation (SQL sort + limit)
  const topDeals = await db
    .select()
    .from(companies)
    .where(
      and(
        eq(companies.status, "deal"),
        sql`${companies.dealValuation} is not null`
      )
    )
    .orderBy(desc(companies.dealValuation))
    .limit(10);

  return { dealsBySector, dealRatioPerSeason, avgValuationBySeason, topDeals };
}

export async function getDistinctSectors(): Promise<string[]> {
  const rows = await db
    .selectDistinct({ sector: companies.sector })
    .from(companies);
  return rows.map((r) => r.sector).sort();
}

export async function getDistinctSeasons(): Promise<number[]> {
  const rows = await db
    .selectDistinct({ season: companies.season })
    .from(companies);
  return rows.map((r) => r.season).sort((a, b) => a - b);
}

export async function getHeroStats(): Promise<{
  totalPitches: number;
  totalDeals: number;
  totalSharks: number;
  totalSeasons: number;
}> {
  const [pitchRow] = await db
    .select({ total: count() })
    .from(companies);
  const [dealRow] = await db
    .select({ total: count() })
    .from(companies)
    .where(eq(companies.status, "deal"));
  const [sharkRow] = await db
    .select({ total: count() })
    .from(sharks);
  const seasons = await db
    .selectDistinct({ season: companies.season })
    .from(companies);

  return {
    totalPitches: Number(pitchRow.total),
    totalDeals: Number(dealRow.total),
    totalSharks: Number(sharkRow.total),
    totalSeasons: seasons.length,
  };
}
