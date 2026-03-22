# Full Redesign — STI Explorer

Branch: `design_changes`

This documents every design change made to the STI Explorer, transforming it from a functional scaffold with default Tailwind/gray styling into a polished, cohesive interface with a distinct visual identity.

---

## Design System Overhaul

### Color Palette

Replaced the generic `brand-*` blue palette with a Deep Reef Teal accent system and richer semantic colors.

| Token | Before (main) | After (redesign) |
|---|---|---|
| Accent/Brand | `brand-500: #3b82f6` (blue) | `accent-700: #0f766e` (teal) |
| Accent range | `brand-50` → `brand-900` (5 stops) | `accent-50` → `accent-900` (9 stops) |
| Deal color | `deal: #16a34a` | `deal: #15803d` (deeper green) |
| No-Deal color | `nodeal: #dc2626` | `nodeal: #b91c1c` (deeper red) |
| Deal light/dark | None | `deal-light: #dcfce7`, `deal-dark: #166534` |
| No-Deal light/dark | None | `nodeal-light: #fee2e2`, `nodeal-dark: #991b1b` |

### Surface & Semantic Tokens

Added CSS custom properties for consistent theming without repeating `dark:` variants everywhere.

| Token | Light | Dark |
|---|---|---|
| `--background` | `#fafaf9` (warm stone) | `#0c0a09` (warm black) |
| `--foreground` | `#1c1917` | `#fafaf9` |
| `--surface` | `#ffffff` | `#1c1917` |
| `--border` | `#e7e5e4` | `#292524` |
| `--muted` | `#78716c` | `#a8a29e` |
| `--subtle` | `#f5f5f4` | `#1c1917` |

Before: Hardcoded `bg-white dark:bg-gray-950`, `text-gray-900 dark:text-gray-100`, `border-gray-200 dark:border-gray-800` on every element.

After: `bg-[var(--surface)]`, `text-[var(--foreground)]`, `border-[var(--border)]` — single source of truth.

### Typography

| Property | Before | After |
|---|---|---|
| Primary font | Inter | Outfit |
| CSS variable | `--font-inter` | `--font-outfit` |
| Mono font | JetBrains Mono | JetBrains Mono (unchanged) |
| Tracking | Default | `tracking-tight` on headings, `tracking-wide` on labels |

### Selection & Focus

Added styled text selection and focus-visible ring:

```css
::selection { background: #ccfbf1; color: #0f766e; }
*:focus-visible { outline: 2px solid #0f766e; outline-offset: 2px; }
```

---

## Layout & Structure

### Homepage (`app/page.tsx`)

| Aspect | Before | After |
|---|---|---|
| Hero layout | Centered text, symmetric | Asymmetric split: `grid-cols-[1.2fr_1fr]` with content left, stats right |
| Hero heading | "Shark Tank India Explorer" | "Shark Tank India, _dissected._" with muted second line |
| Hero subtitle | Generic description | Specific: "Search, filter, compare, and analyze every pitch..." |
| Hero label | None | Uppercase accent label: "The Complete Database" |
| Stats section | None | 2x2 grid of hero stats (pitches, deals, sharks, seasons) |
| Stats data | N/A | New `getHeroStats()` query added to `lib/queries.ts` |
| Featured section title | "Top Deals" | "Top Deals by Valuation" with subtitle |
| Featured grid | 3-column | 2-column (`md:grid-cols-2`) — cards are wider and more readable |
| "View all" link | None | Added at section header + mobile-only bottom link |
| CTA buttons | `rounded-lg`, plain | `rounded-xl`, teal accent, with `active:scale` press feedback |
| Animations | None | `animate-fade-in-up` on hero, `stagger-children` on stats grid |

### Navigation (`components/nav.tsx`)

| Aspect | Before | After |
|---|---|---|
| Position | Static | `sticky top-0 z-40` with `backdrop-blur-xl` |
| Background | Solid white/dark | Semi-transparent: `bg-[var(--background)]/80` |
| Logo | Text only | Badge (`ST` in teal rounded-lg) + "Explorer" text |
| Active indicator | Background highlight | Underline bar below active link (absolute positioned) |
| Links list | Included "Home" | Removed "Home" (logo serves as home link) |
| Mobile menu | None | Full hamburger toggle with mobile-optimized link list |
| Client component | No (server) | Yes — `usePathname()` for active state, `useState` for mobile |

### Footer (`components/footer.tsx`)

| Aspect | Before | After |
|---|---|---|
| Layout | Single centered line | 2-column grid: brand + description left, nav links right |
| Content | Copyright only | Logo badge, description paragraph, data attribution, nav links |
| Styling | `text-gray-500` | Semantic `var(--muted)` tokens, `transition-colors` on links |

### App Layout (`app/layout.tsx`)

| Change | Before | After |
|---|---|---|
| Font import | `Inter` | `Outfit` |
| Body min-height | `min-h-screen` | `min-h-[100dvh]` (respects mobile viewport) |
| Body classes | Hardcoded `bg-white dark:bg-gray-950` | `bg-[var(--background)] text-[var(--foreground)]` |

---

## Page-Level Changes

### Pitches List (`app/pitches/page.tsx`, `pitches-client.tsx`)

| Change | Before | After |
|---|---|---|
| Page header | `h1` only | `h1` + subtitle description |
| Header animation | None | `animate-fade-in-up` |
| Grid | 3-column | 2-column (`md:grid-cols-2`) with `stagger-children` |
| Results count | "X pitches" in `text-sm` | "X results" in `text-xs font-mono` |
| Gap | `gap-6` | `gap-4` (tighter) |
| Filter gap | `gap-4` | `gap-3` |
| Empty state | None | Icon + "No pitches found" + "Try adjusting..." helper text |

### Pitch Detail (`app/pitches/[slug]/page.tsx`)

| Change | Before | After |
|---|---|---|
| Breadcrumb | Plain link | Styled with `underline-offset-4`, in `<nav>` |
| Status badge | `rounded-md` | `rounded-full` with semantic light/dark bg |
| Tags | None | Season, episode, sector, status as `rounded-full` pills |
| Section headings | `text-xl font-semibold` | `text-xs font-semibold uppercase tracking-wider` (label style) |
| Ask/Deal cards | Basic styling | `rounded-2xl` with accent borders on deal card (emerald) |
| Shark links | Text links | Pill buttons with initials avatar + name |
| Website link | `→` arrow | SVG arrow icon with `underline-offset-4` |
| Stagger | None | Progressive `animationDelay` (80ms, 160ms, ..., 400ms) |
| Spacing | `py-8`, `mb-6/8` | `py-10`, `mb-8/10` (more breathing room) |

### Sharks List (`app/sharks/page.tsx`)

| Change | Before | After |
|---|---|---|
| Grid | 3-column | 2-column with `stagger-children` |
| Header | `h1` only | `h1` + subtitle + fade animation |

### Shark Detail (`app/sharks/[slug]/page.tsx`)

| Change | Before | After |
|---|---|---|
| Avatar | Text initials only | `next/image` photo with fallback to initials |
| Avatar shape | `rounded-full` | `rounded-2xl` (softer, more modern) |
| Stats row | Inline text | 3-column grid of `rounded-2xl` stat cards |
| Sectors | Comma-separated text | Teal `rounded-full` pills |
| Deals section | Basic list | `md:grid-cols-2` grid of `PitchCard` components |
| Stagger | None | Progressive `animationDelay` on each section |

### Stats Page (`app/stats/page.tsx`, `stats-charts.tsx`)

| Change | Before | After |
|---|---|---|
| Page header | `h1` only | `h1` + subtitle |
| Chart containers | Basic cards | `ChartSection` wrapper with `rounded-2xl` border, stagger delay |
| Chart layout | Single column | 2-column grid with `[1.4fr_1fr]` and `[1fr_1.4fr]` splits |
| Tooltip styling | Default recharts | Custom: `rounded-xl`, `var(--border)`, `var(--surface)`, shadow |
| Bar radius | Square | Rounded corners (`radius={[4,4,0,0]}`) |
| Colors | Generic | Semantic constants: `COLORS.deal`, `COLORS.accent`, etc. |
| Animations | None | `animate-fade-in-up` with stagger delays per chart |

### Compare Page (`app/compare/page.tsx`, `compare-client.tsx`)

| Change | Before | After |
|---|---|---|
| Select inputs | Basic gray styling | Shared `selectClasses` with teal focus ring |
| Empty state | "Select a pitch" text | Icon + styled prompt |
| Loading state | None | Skeleton shimmer cards |
| Error state | None | Red-tinted error card |
| Comparison table | Basic | Styled `<table>` with deal rows highlighted in green |
| Shark tags | None | Teal `rounded-full` pills |
| Animation | None | `animate-fade-in-up` wrapper |

### Error Page (`app/error.tsx`)

| Change | Before | After |
|---|---|---|
| Layout | Basic centered | Centered with icon, structured hierarchy |
| Icon | None | Warning triangle in red-tinted circle |
| Error ID | Not shown | Displayed in `font-mono` when `digest` exists |
| CTA | Basic button | `rounded-xl` teal button with press feedback |
| Animation | None | `animate-fade-in-up` |

### Not Found (`app/not-found.tsx`)

| Change | Before | After |
|---|---|---|
| 404 text | `text-6xl font-bold` | `text-7xl font-mono tracking-tighter` in border color (subtle) |
| Copy | Generic | "This pitch doesn't exist — even the sharks passed on it." |
| CTA | Basic button | `rounded-xl` teal with press feedback |
| Animation | None | `animate-fade-in-up` |

### Loading State (`app/pitches/loading.tsx`)

| Change | Before | After |
|---|---|---|
| Skeleton style | `animate-pulse` gray blocks | Custom `.skeleton` shimmer with gradient sweep |
| Structure | Simple blocks | Mirrors actual page layout (header, search, filters, card grid) |
| Grid | 3-column | 2-column matching redesigned pitches page |

---

## Component Changes

### PitchCard (`components/ui/pitch-card.tsx`)

| Change | Before | After |
|---|---|---|
| Border radius | `rounded-xl` | `rounded-2xl` |
| Background | None explicit | `bg-[var(--surface)]` |
| Hover | `hover:shadow-md` | Lift + shadow via `hover-lift` class |
| Season label | `text-sm text-gray-500` | `text-xs font-mono text-[var(--muted)]` |
| Season format | `S1 E2` | `S1 / E2` (separator) |
| Status badge | `rounded-md`, basic colors | `rounded-full`, semantic light/dark colors |
| Title hover | None | Color shift to accent on group hover |
| Financial data | `text-sm text-gray-500` | `text-xs font-mono` with border-top separator |
| Deal highlight | None | Green deal row below ask row |

### SharkCard (`components/ui/shark-card.tsx`)

| Change | Before | After |
|---|---|---|
| Avatar | None | Photo via `next/image` or initials fallback |
| Border radius | `rounded-xl` | `rounded-2xl` |
| Hover | `hover:shadow-md` | `hover-lift` class |
| Title hover | None | Accent color shift |
| Stats | `text-sm text-gray-500` | `text-xs font-mono` with deal count + avg equity |
| Sectors | None | Up to 4 pills + "+N" overflow |

### SearchBar (`components/search/search-bar.tsx`)

| Change | Before | After |
|---|---|---|
| Icon | None | Magnifying glass SVG, absolute positioned left |
| Input padding | `px-4` | `pl-10 pr-4` (room for icon) |
| Focus ring | `ring-1 ring-brand-500` | `ring-2 ring-accent-600/20` (softer) |
| Border radius | `rounded-lg` | `rounded-xl` |
| Placeholder | Default gray | `placeholder-stone-400 dark:placeholder-stone-600` |

### FilterBar (`components/search/filter-bar.tsx`)

| Change | Before | After |
|---|---|---|
| Select styling | Inline, repeated per select | Shared `selectClasses` constant |
| Border radius | `rounded-lg` | `rounded-xl` |
| Focus ring | `ring-1 ring-brand-500` | `ring-2 ring-accent-600/20` |
| Gap | `gap-3` | `gap-2.5` |

### ThemeToggle (`components/ui/theme-toggle.tsx`)

| Change | Before | After |
|---|---|---|
| Styling | `text-gray-500 hover:bg-gray-100` | `text-[var(--muted)] hover:bg-[var(--subtle)]` |
| Icons | `strokeWidth={2}` | `strokeWidth={1.5}` (lighter, more refined) |
| Border radius | `rounded-md` | `rounded-lg` |

---

## Data Layer

### New Query: `getHeroStats()` (`lib/queries.ts`)

Added a new query to power the homepage stats grid:

```ts
export async function getHeroStats(): Promise<{
  totalPitches: number;
  totalDeals: number;
  totalSharks: number;
  totalSeasons: number;
}>
```

Runs 3 parallel DB queries (total pitches, deal count, shark count) and derives season count.

### Seed Script (`scripts/seed.ts`)

Added shark photo URL mapping:
- Maps known shark names to photo filenames in `public/sharks/`
- Sets `photoUrl` field on shark records during seeding
- Supports photo display in `SharkCard` and shark detail pages

---

## Animation System

Added to `globals.css` (before Emil refinements):

| Feature | Implementation |
|---|---|
| `@keyframes fade-in-up` | `translateY → 0` + `opacity 0 → 1` |
| `.animate-fade-in-up` | Single element entrance animation |
| `.stagger-children` | Auto-stagger child elements with `animation-delay` |
| `.skeleton` shimmer | Gradient sweep loading skeleton |
| `scroll-behavior: smooth` | Smooth anchor scrolling |

Used across all pages via `animate-fade-in-up` class and inline `animationDelay` style props for progressive section reveals.

---

## Design Philosophy

The redesign follows these principles:

1. **Warm neutrals over cold grays** — Stone palette (`stone-*`) instead of neutral gray creates a more inviting feel
2. **Semantic tokens over hardcoded colors** — CSS variables (`--surface`, `--border`, `--muted`) eliminate `dark:` repetition
3. **Teal accent over blue** — Distinguishes from generic SaaS blue; teal feels more editorial and data-focused
4. **Larger border radius** — `rounded-2xl` on cards, `rounded-xl` on inputs/buttons for a softer, modern look
5. **Mono for data, sans for text** — Financial figures and stats use `font-mono` for tabular alignment
6. **Asymmetric layouts** — Hero grid uses `1.2fr_1fr`; stat grids use uneven splits for visual interest
7. **Progressive disclosure** — Staggered animations reveal content in reading order
8. **Empty states matter** — Every list has a designed empty/loading/error state
