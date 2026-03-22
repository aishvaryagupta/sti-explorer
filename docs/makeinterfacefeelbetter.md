# Make Interfaces Feel Better — Changes Applied

## Overview

A systematic pass through the entire STI Explorer codebase applying micro-detail improvements based on the "Make Interfaces Feel Better" design engineering principles. These are small, compounding details that make the difference between an interface that looks fine and one that feels polished.

---

## Global CSS (`app/globals.css`)

### Font Smoothing

Added `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale` to the `body` element. This produces crisper, thinner text rendering on macOS — the default subpixel rendering makes text appear heavier than intended, especially with the Outfit font.

### Pressable Scale Fix

Changed `.pressable:active` from `scale(0.97)` to `scale(0.96)`. The guideline specifies exactly `0.96` — never smaller than `0.95` to avoid feeling exaggerated.

### Button Lift (`btn-lift`)

New utility class for primary and ghost buttons:
- **Hover**: `translateY(-1px)` + subtle `box-shadow` for a floating effect
- **Active**: `translateY(0) scale(0.96)` — snaps back down with tactile press
- Gated behind `@media (hover: hover) and (pointer: fine)` to avoid ghost effects on touch devices

### Card Shadow (`card-shadow`)

Layered transparent `box-shadow` values for natural depth on cards:
```css
box-shadow:
  0 1px 2px rgba(0, 0, 0, 0.04),
  0 2px 4px rgba(0, 0, 0, 0.03),
  0 4px 12px rgba(0, 0, 0, 0.02);
```
Dark mode uses stronger opacities (`0.12`, `0.08`, `0.06`). Multiple layers simulate how real light casts shadows — a single `box-shadow` value always looks flat.

### Image Outline (`img-outline`)

Subtle `1px solid rgba(0, 0, 0, 0.06)` outline on images with `outline-offset: -1px`. This gives images a consistent edge against any background, preventing them from bleeding into similarly-colored surfaces.

---

## Typography

### `text-wrap: balance` on Headings

Applied to every `h1` and `h2` across:
- Home page (hero heading, featured section heading)
- All list pages (Pitches, Sharks, Stats, Compare)
- Detail pages (pitch detail, shark profile)
- Error and 404 pages

`text-wrap: balance` distributes text evenly across lines, preventing the common problem where a heading wraps with one word orphaned on the second line.

### `text-wrap: pretty` on Body Text

Applied to all description/body paragraphs across every page and the footer. `text-wrap: pretty` prevents orphaned words at the end of paragraphs — the browser adjusts line breaks to avoid a single word sitting alone on the last line.

### `font-variant-numeric: tabular-nums`

Applied via Tailwind's `tabular-nums` class to all dynamic number displays:
- Hero stats (home page)
- Pitch card ask/deal amounts
- Shark card deal counts and equity percentages
- Shark profile stat cards
- Pitch detail financial tables (ask + deal)
- Compare page value cells
- Pitches result counter
- Stats dashboard chart labels and ratios

Tabular numbers ensure all digits occupy the same width. Without this, numbers like "111" and "888" have different widths, causing layout shift when values change dynamically.

---

## Interactions

### Theme Toggle Cross-Fade

**Before**: Icons swapped instantly by conditionally rendering one or the other.

**After**: Both sun and moon SVGs are always in the DOM. The inactive icon is hidden with:
- `opacity: 0`
- `scale(0.25)`
- `blur(4px)`

The active icon shows with:
- `opacity: 1`
- `scale(1)`
- `blur(0px)`

Transition uses `cubic-bezier(0.2, 0, 0, 1)` at `300ms` — this gives both enter and exit animations without any animation library dependency.

### Theme Toggle Hit Area

Increased from ~36px (`p-2` + 20px icon) to 40x40px (`h-10 w-10`). Interactive elements need at least 40x40px to be comfortably tappable.

### Card Press Feedback

Added `pressable` class to the `<Link>` wrapper on `PitchCard` and `SharkCard`. Cards now `scale(0.96)` on click, giving immediate tactile feedback that the click registered.

### Button Hover Lift

Replaced `pressable` with `btn-lift` on primary CTA buttons (home page, 404 page, error page). Buttons now lift `1px` with a subtle shadow on hover, then press down on click.

---

## Surfaces

### Card Shadows

Added `card-shadow` to all card-like surfaces:
- `PitchCard` and `SharkCard` components
- Hero stat cards (home page)
- Shark profile stat cards
- Pitch detail Ask/Deal cards
- Stats dashboard chart sections
- Compare page comparison columns

Cards now have subtle multi-layer depth even at rest, complementing the existing `hover-lift` shadow on hover.

### Image Outlines

Added `img-outline` to shark avatar images in:
- `SharkCard` component (list view)
- Shark profile page (detail view)

---

## Files Modified

| File | Changes |
|------|---------|
| `app/globals.css` | Font smoothing, pressable fix, btn-lift, card-shadow, img-outline utilities |
| `app/page.tsx` | text-balance, text-pretty, tabular-nums, card-shadow, btn-lift |
| `app/pitches/page.tsx` | text-balance, text-pretty |
| `app/pitches/pitches-client.tsx` | text-pretty, tabular-nums |
| `app/pitches/[slug]/page.tsx` | text-balance, text-pretty, card-shadow, tabular-nums |
| `app/sharks/page.tsx` | text-balance, text-pretty |
| `app/sharks/[slug]/page.tsx` | text-balance, text-pretty, img-outline, card-shadow, tabular-nums |
| `app/stats/page.tsx` | text-balance, text-pretty |
| `app/stats/stats-charts.tsx` | card-shadow, tabular-nums |
| `app/compare/page.tsx` | text-balance, text-pretty |
| `app/compare/compare-client.tsx` | card-shadow, tabular-nums |
| `app/not-found.tsx` | text-balance, text-pretty, btn-lift |
| `app/error.tsx` | text-balance, text-pretty, btn-lift |
| `components/footer.tsx` | text-pretty |
| `components/ui/pitch-card.tsx` | card-shadow, pressable, tabular-nums |
| `components/ui/shark-card.tsx` | card-shadow, img-outline, pressable, tabular-nums |
| `components/ui/theme-toggle.tsx` | Cross-fade animation, 40px hit area |

---

## Checklist Verification

- [x] Nested rounded elements use concentric border radius
- [x] Icons are optically centered
- [x] Shadows used instead of borders where appropriate (card-shadow added)
- [x] Enter animations are split and staggered (already existed)
- [x] Exit animations are subtle (mobile menu already handled)
- [x] Dynamic numbers use tabular-nums
- [x] Font smoothing is applied
- [x] Headings use text-wrap: balance
- [x] Images have subtle outlines
- [x] Buttons use scale on press where appropriate
- [x] No `transition: all` — only specific properties
- [x] `will-change` only on transform/opacity/filter, never `all`
- [x] Interactive elements have at least 40x40px hit area
