import { sqliteTable, text, integer, real, uniqueIndex, primaryKey } from "drizzle-orm/sqlite-core";

export const episodes = sqliteTable(
  "episodes",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    season: integer("season").notNull(),
    episode: integer("episode").notNull(),
    sonyLivUrl: text("sony_liv_url"),
  },
  (table) => [
    uniqueIndex("episodes_season_episode_idx").on(table.season, table.episode),
  ]
);

export const companies = sqliteTable("companies", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  founder: text("founder").notNull(),
  sector: text("sector").notNull(),
  season: integer("season").notNull(),
  episode: integer("episode"),
  description: text("description"),
  askAmount: real("ask_amount"),
  askEquity: real("ask_equity"),
  askValuation: real("ask_valuation"),
  dealAmount: real("deal_amount"),
  dealEquity: real("deal_equity"),
  dealValuation: real("deal_valuation"),
  dealDebt: real("deal_debt"),
  status: text("status", { enum: ["deal", "no_deal", "counter"] }).notNull(),
  currentStatus: text("current_status", {
    enum: ["operating", "shut_down", "acquired"],
  }),
  website: text("website"),
  logoUrl: text("logo_url"),
});

export const sharks = sqliteTable("sharks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  photoUrl: text("photo_url"),
  bio: text("bio"),
});

export const dealSharks = sqliteTable(
  "deal_sharks",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    companyId: integer("company_id")
      .notNull()
      .references(() => companies.id),
    sharkId: integer("shark_id")
      .notNull()
      .references(() => sharks.id),
  },
  (table) => [
    uniqueIndex("deal_sharks_company_shark_idx").on(
      table.companyId,
      table.sharkId
    ),
  ]
);
