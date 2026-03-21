# STI Explorer — Scaffolding Plan

## Overview

STI Explorer is a Shark Tank India data explorer web app. This document outlines the phased scaffolding plan reviewed and refined by the principal architect.

---

## Phase 1: Init Next.js + Dependencies + Tailwind v4 Config

**Goal:** Set up the project foundation — framework, packages, styling, and config.

**Steps:**

1. Run `create-next-app` (no `--src-dir` — `app/` lives at project root, matching the spec)
2. Install all runtime dependencies:
   - `next`, `@libsql/client`, `drizzle-orm`, `fuse.js`, `recharts`
   - `clsx`, `tailwind-merge`, `@tanstack/react-table`, `nuqs`, `next-themes`
   - `@vercel/analytics`, `@vercel/og`, `slugify`
3. Install all dev dependencies:
   - `tailwindcss`, `drizzle-kit`, `typescript`, `csv-parse`
4. Set up `app/globals.css` with Tailwind v4 config (see below)
5. Verify `tsconfig.json` has `"strict": true` and path alias `"@/*": ["./*"]`
6. Create `.env.local` template with `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`

**Tailwind v4 — Critical Difference from v3:**

Tailwind v4 does NOT use a `tailwind.config.ts` file. All configuration lives in CSS:

```css
/* app/globals.css */
@import "tailwindcss";

@plugin "@tailwindcss/typography";
@plugin "@tailwindcss/forms";

@variant dark (&:where(.dark, .dark *));

@theme {
  --color-brand-50: #eff6ff;
  --color-brand-500: #3b82f6;
  --color-brand-900: #1e3a5f;
  --color-deal: #16a34a;
  --color-nodeal: #dc2626;
  --font-sans: "Inter", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}
```

Key differences:
- `@import "tailwindcss"` replaces `@tailwind base/components/utilities`
- `@theme { }` replaces the `theme.extend` object in JS config
- `@plugin` replaces the `plugins: []` array in JS config
- `@variant dark (...)` replaces `darkMode: 'class'` in JS config (needed for `next-themes`)
- Content detection is automatic — no `content: [...]` array needed

---

## Phase 2: Database Layer (Schema + Connection + Seed)

**Goal:** Define tables, connect to Turso, write a seed script with sample data.

**Steps:**

1. Create `db/schema.ts` — 3 tables:
   - `companies` — all pitch data (name, founder, sector, season, ask/deal amounts, status, etc.)
   - `sharks` — shark profiles (name, photo, bio)
   - `deal_sharks` — junction table linking companies to sharks who invested
2. Create `db/index.ts` — Turso connection using `@libsql/client` **HTTP mode** (not WebSocket)
   - Export a singleton Drizzle instance: `const db = drizzle(client)`
3. Create `drizzle.config.ts` at project root (for `drizzle-kit` CLI)
4. Create `data/sti_pitches.csv` with representative sample data
5. Create `scripts/seed.ts`:
   - Uses `csv-parse` to read the CSV
   - Uses `slugify` for URL-safe slugs
   - **Idempotent** — clears all data before inserting (safe to run multiple times)
6. Use `drizzle-kit push` for schema management (no migration files needed at this scale)

**Why HTTP mode for Turso:**

Vercel serverless functions are short-lived — they spin up, do work, and die. HTTP is stateless and fits perfectly. WebSocket connections would get cut off randomly in this environment.

---

## Phase 3a: Data Access Layer + Types

**Goal:** Create typed query functions and shared TypeScript types that pages and components will use.

**Steps:**

1. Create `lib/types.ts` — shared TypeScript types (inferred from Drizzle schema where possible)
2. Create `lib/queries.ts` — typed DB query functions:
   - `getAllPitches(filters?)` — with optional season/sector/status filters
   - `getPitchBySlug(slug)` — single pitch with related sharks
   - `getAllSharks()` — all sharks with deal counts
   - `getSharkBySlug(slug)` — single shark with deal history
   - `getStats()` — aggregated statistics for the dashboard
   - `getFeaturedPitches()` — for the homepage
3. Create `lib/utils.ts` — the `cn()` helper (clsx + tailwind-merge)

**Key architectural decision:** SSR/SSG pages import from `lib/queries.ts` directly — they do NOT call API routes. Only client-side code (compare page, search) uses API routes. Server components querying their own API routes is an anti-pattern in Next.js App Router (unnecessary HTTP round-trip to yourself).

---

## Phase 3b: Root Layout Shell

**Goal:** Build the app shell that wraps every page — nav, footer, fonts, dark mode, analytics.

**Steps:**

1. Create `app/layout.tsx`:
   - Inter font (primary) + JetBrains Mono (for numbers/stats)
   - `ThemeProvider` from `next-themes` (wraps children for dark mode)
   - Navigation bar with links to: Home, Pitches, Sharks, Stats, Compare
   - Footer with project info
   - `@vercel/analytics` Analytics component
2. Import `app/globals.css` (Tailwind v4 theme from Phase 1)

**Why this comes before components:** Components like `ThemeToggle` need the `ThemeProvider` to exist higher in the component tree. Building the layout first ensures providers are in place.

---

## Phase 3c: Shared UI Components

**Goal:** Build reusable components used across multiple pages.

**Steps:**

1. `components/ui/pitch-card.tsx` — card displaying pitch name, ask amount, deal status badge
2. `components/ui/shark-card.tsx` — card displaying shark name, photo, deal count
3. `components/ui/theme-toggle.tsx` — dark/light mode switch (uses `next-themes` `useTheme`)
4. `components/search/search-bar.tsx` — Fuse.js fuzzy search input
5. `components/search/filter-bar.tsx` — dropdowns for season, sector, status filters

**Dependencies satisfied:**
- Types from Phase 3a tell components what data shape to expect
- Layout from Phase 3b provides the ThemeProvider that ThemeToggle needs

---

## Phase 4: API Routes

**Goal:** Backend endpoints for client-side data fetching.

**Steps:**

1. `app/api/pitches/route.ts` — GET with query params (season, sector, status, search, ids)
2. `app/api/sharks/route.ts` — GET all sharks with aggregated stats
3. `app/api/stats/route.ts` — GET aggregated statistics

**These are thin wrappers** around `lib/queries.ts`. They exist solely for client-side consumers:
- The **compare page** (fully client-rendered, needs to fetch pitch data)
- Potentially the **search** if server-side filtering is ever needed

SSR/SSG pages do NOT use these routes — they call `lib/queries.ts` directly.

---

## Phase 5: All Pages

**Goal:** Build every page in the app.

**Pages:**

| Route | Rendering | Key Dependencies |
|-------|-----------|-----------------|
| `app/page.tsx` | SSR | SearchBar, PitchCard, `getFeaturedPitches()` |
| `app/pitches/page.tsx` | SSR | `nuqs` (URL params), `@tanstack/react-table`, FilterBar |
| `app/pitches/[slug]/page.tsx` | SSG | `generateStaticParams`, `generateMetadata`, JSON-LD |
| `app/sharks/page.tsx` | SSG | SharkCard grid |
| `app/sharks/[slug]/page.tsx` | SSG | `generateStaticParams`, `generateMetadata`, deal history |
| `app/stats/page.tsx` | ISR (24hr) | Recharts (Bar, Pie, Line, Radar, Scatter charts) |
| `app/compare/page.tsx` | Client | Fetches from `/api/pitches`, side-by-side layout |

**Error/Loading/Not-Found States:**

- `app/not-found.tsx` — custom 404 page
- `app/pitches/loading.tsx` — skeleton/spinner while pitch list loads
- `app/error.tsx` — friendly error boundary

**Key integration details:**
- `nuqs` keeps filters in the URL on the pitches page (bookmarkable, shareable)
- `@tanstack/react-table` makes the pitches list sortable by column
- Fuse.js is hydrated client-side with server-rendered data (no loading spinner on first paint)
- SSG pages are built at deploy time via `generateStaticParams` — a redeploy is needed after reseeding data

---

## Phase 6: SEO Infrastructure

**Goal:** Make every page discoverable and shareable.

**Steps:**

1. `app/sitemap.ts` — auto-generates XML sitemap listing all pitch and shark URLs
2. `app/robots.ts` — allows all crawlers to index everything
3. `app/api/og/[slug]/route.tsx` — dynamic OG images via `@vercel/og`:
   - Branded card with company name, season, ask amount, DEAL/NO DEAL badge
   - Shows up when links are shared on Twitter/WhatsApp/LinkedIn
4. Add JSON-LD structured data to pitch and shark detail pages
5. Add canonical URLs to all pages (prevents duplicate content issues)
6. Verify internal linking:
   - Pitch pages link to shark profiles
   - Shark profiles link back to their deals
   - Related pitches section on detail pages

---

## Target Directory Structure

```
/
├── app/
│   ├── globals.css              <- Tailwind v4 theme (@import, @theme, @plugin, @variant)
│   ├── layout.tsx               <- Root layout (nav, footer, fonts, ThemeProvider)
│   ├── page.tsx                 <- Homepage
│   ├── not-found.tsx            <- Custom 404
│   ├── error.tsx                <- Error boundary
│   ├── pitches/
│   │   ├── page.tsx             <- Browse pitches (SSR + nuqs + react-table)
│   │   ├── loading.tsx          <- Loading skeleton
│   │   └── [slug]/
│   │       └── page.tsx         <- Pitch detail (SSG)
│   ├── sharks/
│   │   ├── page.tsx             <- All sharks
│   │   └── [slug]/
│   │       └── page.tsx         <- Shark profile (SSG)
│   ├── stats/
│   │   └── page.tsx             <- Charts dashboard (ISR)
│   ├── compare/
│   │   └── page.tsx             <- Side-by-side (client)
│   ├── api/
│   │   ├── pitches/route.ts     <- For client-side consumers only
│   │   ├── sharks/route.ts
│   │   ├── stats/route.ts
│   │   └── og/[slug]/route.tsx  <- Dynamic OG images
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── ui/                      <- PitchCard, SharkCard, ThemeToggle
│   └── search/                  <- SearchBar, FilterBar
├── db/
│   ├── schema.ts                <- Drizzle table definitions (3 tables)
│   └── index.ts                 <- Turso connection (HTTP mode)
├── lib/
│   ├── utils.ts                 <- cn() helper
│   ├── queries.ts               <- Typed DB query functions
│   └── types.ts                 <- Shared TypeScript types
├── scripts/
│   └── seed.ts                  <- Idempotent seed script
├── data/
│   └── sti_pitches.csv          <- Sample data
├── drizzle.config.ts            <- Drizzle Kit config (project root)
├── .env.local                   <- TURSO_DATABASE_URL + TURSO_AUTH_TOKEN
├── next.config.ts
├── tsconfig.json
├── package.json
└── postcss.config.mjs
```

---

## Dependency Chain

```
Phase 1 (Init)
  └── Phase 2 (Database)
        └── Phase 3a (Data access + types)
              ├── Phase 3b (Layout shell)
              │     └── Phase 3c (Shared components)
              │           └── Phase 5 (Pages) ──── Phase 6 (SEO)
              └── Phase 4 (API routes) ──┘
```

Phases 3b/3c and Phase 4 can run in parallel once Phase 3a is complete.
Phase 5 requires both Phase 3c and Phase 4 to be done.
Phase 6 requires Phase 5 to be done.
