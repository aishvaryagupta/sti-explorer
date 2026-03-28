import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { parse } from "csv-parse/sync";
import fs from "fs";
import path from "path";
import slugify from "slugify";
import { companies, sharks, dealSharks, episodes } from "../db/schema";

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const db = drizzle(client);

function makeSlug(name: string): string {
  return slugify(name, { lower: true, strict: true });
}

async function seed() {
  console.log("Seeding database...");

  // Clear existing data (idempotent)
  console.log("Clearing existing data...");
  await db.delete(dealSharks);
  await db.delete(companies);
  await db.delete(sharks);
  await db.delete(episodes);

  // Seed sharks
  console.log("Seeding sharks...");
  const sharksData = JSON.parse(
    fs.readFileSync(path.join(__dirname, "../data/sharks.json"), "utf-8")
  ) as { name: string; bio: string; deals: string[] }[];

  // Map shark names to photo filenames (only sharks with photos in public/sharks/)
  const sharkPhotos = new Set([
    "Amit Jain",
    "Ritesh Agarwal",
    "Varun Dua",
    "Vineeta Singh",
    "Deepinder Goyal",
    "Ghazal Alagh",
    "Ashneer Grover",
    "Viraj Bahl",
    "Kanika Tekriwal",
    "Peyush Bansal",
    "Ronnie Screwvala",
    "Namita Thapar",
    "Anupam Mittal",
    "Azhar Iqubal",
    "Varun Alagh",
    "Kunal Bahl",
    "Aman Gupta",
  ]);

  const sharkMap = new Map<string, number>();
  for (const shark of sharksData) {
    const slug = makeSlug(shark.name);
    const [inserted] = await db
      .insert(sharks)
      .values({
        slug,
        name: shark.name,
        bio: shark.bio,
        photoUrl: sharkPhotos.has(shark.name) ? `/sharks/${slug}.jpeg` : null,
      })
      .returning({ id: sharks.id });
    sharkMap.set(shark.name, inserted.id);
  }
  console.log(`  Inserted ${sharkMap.size} sharks`);

  // Seed companies from CSV
  console.log("Seeding companies...");
  const csv = fs.readFileSync(
    path.join(__dirname, "../data/sti_pitches.csv"),
    "utf-8"
  );
  const rows = parse(csv, { columns: true, skip_empty_lines: true }) as Record<string, string>[];

  const companyMap = new Map<string, number>();
  for (const row of rows) {
    const [inserted] = await db
      .insert(companies)
      .values({
        slug: row.slug || makeSlug(row.company_name),
        name: row.company_name,
        founder: row.founder,
        sector: row.sector,
        season: parseInt(row.season),
        episode: row.episode ? parseInt(row.episode) : null,
        description: row.description || null,
        askAmount: row.ask_amount_lakhs ? parseFloat(row.ask_amount_lakhs) : null,
        askEquity: row.ask_equity_pct ? parseFloat(row.ask_equity_pct) : null,
        askValuation: row.ask_valuation_cr ? parseFloat(row.ask_valuation_cr) : null,
        dealAmount: row.deal_amount_lakhs ? parseFloat(row.deal_amount_lakhs) : null,
        dealEquity: row.deal_equity_pct ? parseFloat(row.deal_equity_pct) : null,
        dealValuation: row.deal_valuation_cr ? parseFloat(row.deal_valuation_cr) : null,
        dealDebt: row.deal_debt_lakhs ? parseFloat(row.deal_debt_lakhs) : null,
        status: row.deal_status,
        currentStatus: row.current_status || null,
        website: row.website || null,
      })
      .returning({ id: companies.id });
    companyMap.set(row.company_name, inserted.id);
  }
  console.log(`  Inserted ${companyMap.size} companies`);

  // Seed episodes from unique (season, episode) pairs in CSV
  console.log("Seeding episodes...");
  const episodeSet = new Set<string>();
  for (const row of rows) {
    const season = parseInt(row.season);
    const episode = row.episode ? parseInt(row.episode) : 0;
    if (episode > 0) {
      episodeSet.add(`${season},${episode}`);
    }
  }
  let episodeCount = 0;
  for (const key of episodeSet) {
    const [season, episode] = key.split(",").map(Number);
    await db.insert(episodes).values({ season, episode, sonyLivUrl: null });
    episodeCount++;
  }
  console.log(`  Inserted ${episodeCount} episodes`);

  // Seed deal_sharks junction table
  console.log("Seeding deal-shark relationships...");
  let dealSharkCount = 0;
  for (const shark of sharksData) {
    const sharkId = sharkMap.get(shark.name);
    if (!sharkId) continue;

    for (const companyName of shark.deals) {
      const companyId = companyMap.get(companyName);
      if (!companyId) {
        console.warn(`  Warning: Company "${companyName}" not found for shark "${shark.name}"`);
        continue;
      }
      await db.insert(dealSharks).values({ companyId, sharkId });
      dealSharkCount++;
    }
  }
  console.log(`  Inserted ${dealSharkCount} deal-shark relationships`);

  console.log("Seeding complete!");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
