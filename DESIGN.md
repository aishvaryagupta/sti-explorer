# Design System: STI Explorer

## 1. Visual Theme & Atmosphere

A confident, data-rich explorer with gallery-level breathing room and deliberate asymmetry.
The mood is "investment boardroom meets editorial magazine" — warm neutrals provide gravitas,
a singular teal accent evokes ocean depth (sharks, deals, depth of data), and monospace
numerals reinforce the financial data nature of every screen.

- **Density:** 5 (Daily App Balanced — data-rich but not cramped)
- **Variance:** 8 (Asymmetric — left-aligned heroes, offset grids, no centered symmetry)
- **Motion:** 6 (Fluid CSS — spring-physics hover, staggered reveals, no scroll-jacking)

## 2. Color Palette & Roles

### Light Mode
- **Warm Canvas** (#FAFAF9) — Primary background surface, Stone-50 warmth
- **Pure Surface** (#FFFFFF) — Card and container fill
- **Charcoal Ink** (#1C1917) — Primary text, Stone-900 depth
- **Warm Steel** (#78716C) — Secondary text, descriptions, metadata (Stone-500)
- **Muted Stone** (#A8A29E) — Tertiary text, placeholders (Stone-400)
- **Whisper Border** (#E7E5E4) — Card borders, structural lines (Stone-300)
- **Subtle Wash** (#F5F5F4) — Section backgrounds, tag fills (Stone-100)

### Dark Mode
- **Deep Basalt** (#0C0A09) — Primary background, Stone-950
- **Obsidian Surface** (#1C1917) — Card fill, elevated surfaces (Stone-900)
- **Pale Chalk** (#FAFAF9) — Primary text (Stone-50)
- **Warm Ash** (#A8A29E) — Secondary text (Stone-400)
- **Shadow Border** (#292524) — Card borders, dividers (Stone-800)

### Functional Colors
- **Deep Reef** (#0F766E) — Single accent: CTAs, active states, focus rings, links (Teal-700, S:77%)
- **Reef Light** (#CCFBF1) — Accent tint for light mode badges/backgrounds (Teal-100)
- **Reef Dark** (#134E4A) — Accent tint for dark mode (Teal-900)
- **Deal Olive** (#15803D) — Successful deal indicator (Green-700)
- **No Deal Clay** (#B91C1C) — No deal indicator (Red-700)

### Banned
- Pure black (#000000) — use Stone-950 (#0C0A09)
- Purple/violet accents of any kind
- Neon gradients or outer glow shadows
- Saturated blue (#2563EB or similar generic brand blue)

## 3. Typography Rules

- **Display:** `Outfit` — Track-tight, controlled scale, weight-driven hierarchy. Not Inter.
- **Body:** `Outfit` — Relaxed leading, 65ch max-width, warm secondary color
- **Mono:** `JetBrains Mono` — Financial figures, deal amounts, equity percentages, metadata
- **Scale:** Display 3xl-5xl (not screaming). Body base/lg. Labels xs/sm.
- **Banned:** Inter, system sans-serif defaults, any serif font

## 4. Component Stylings

- **Buttons:** Flat fill with Deep Reef accent. No outer glow. Active: -translate-y-[1px] + scale-[0.98]. Ghost variant: transparent with border.
- **Cards:** Rounded-2xl. 1px Whisper Border. Hover: subtle shadow tinted to stone. No 3-equal-column rows.
- **Tags/Badges:** Rounded-full. Subtle Wash fill + Warm Steel text. Deal badges use olive/clay.
- **Inputs:** Label above, accent focus ring (Deep Reef). Stone-300 border resting. No floating labels.
- **Loaders:** Skeleton shimmer matching layout dimensions. No circular spinners.
- **Empty States:** Composed layout with guidance text.

## 5. Layout Principles

- Asymmetric hero: left-aligned text, right-side decorative stats/visuals
- CSS Grid over Flexbox math: `grid grid-cols-1 md:grid-cols-2` primary, `lg:grid-cols-3` maximum
- No 3-equal-card rows for feature sections (use 2-col or asymmetric)
- Max-width containment: `max-w-7xl mx-auto`
- Full-height sections: `min-h-[100dvh]` never `h-screen`
- Mobile: strict single-column collapse below md (768px)

## 6. Motion & Interaction

- **Hover:** `transition-all duration-200 ease-out` on all interactive elements
- **Cards:** translateY(-2px) + shadow elevation on hover
- **Buttons:** scale-[0.98] on active for tactile push
- **Page loads:** Staggered fade-in via CSS `animation-delay: calc(var(--index) * 80ms)`
- **Charts:** Use accent (#0F766E) as primary chart color, stone grays for axes
- **Performance:** Only animate transform + opacity. No layout thrashing.

## 7. Anti-Patterns (Banned)

- No emojis anywhere in UI
- No Inter font
- No pure black (#000000)
- No neon/outer glow shadows
- No oversaturated accents (>80% saturation)
- No 3-column equal card grids for features
- No centered hero sections
- No AI copywriting clichés ("Elevate", "Seamless", "Unleash", "Next-Gen")
- No generic serif fonts
- No custom mouse cursors
- No h-screen (use min-h-[100dvh])
- No filler text: "Scroll to explore", scroll arrows, bouncing chevrons
