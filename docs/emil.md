# Animation Improvements — Emil Design Engineering Audit

Applied Emil Kowalski's design engineering principles to the STI Explorer animation system. Every change below follows the core rule: unseen details compound into interfaces people love without knowing why.

## Custom Easing Variables

Added to `:root` in `globals.css`. Default CSS easings are too weak — these have the punch that makes animations feel intentional.

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);     /* UI interactions */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);  /* On-screen movement */
--ease-spring: cubic-bezier(0.16, 1, 0.3, 1);    /* Page entrance */
```

## Changes Summary

| Category | Before | After | Why |
|---|---|---|---|
| **Stagger timing** | 80ms intervals, 640ms total | 50ms intervals, 400ms total | Later items felt sluggish; 50ms keeps cascade visible without blocking |
| **Fade-in** | `translateY(12px)`, 0.5s | `translateY(8px)`, 0.4s | Less dramatic movement, tighter timing |
| **Card hover** | `transition-all duration-200` with inline shadow | `.hover-lift` class (specific `transform` + `box-shadow`) | `transition-all` causes layout thrash; specific properties skip layout/paint |
| **Card hover guard** | Always active | Gated behind `@media (hover: hover) and (pointer: fine)` | Touch devices trigger false hover states on tap |
| **Button press** | `active:scale-[0.98]` with no transform transition | `.pressable` class (160ms `--ease-out`) | Press feedback snapped instead of easing — felt disconnected |
| **Mobile menu** | Instant mount/unmount (`{open && ...}`) | `grid-rows-[0fr]`→`[1fr]` transition + staggered item opacity | Jarring toggle broke spatial consistency |
| **Hamburger icon** | No transition | 90deg rotation on open | Visual feedback that state changed |
| **Input focus** | `transition-all duration-200` | `transition-[border-color,box-shadow] duration-150` | Only border + ring change on focus; no need to animate everything |
| **Color transitions** | `duration-200` everywhere | `duration-150` | 150ms is snappier for simple color shifts |
| **Shimmer skeleton** | `ease-in-out` | `linear` | Constant oscillating motion should be linear, not eased |
| **Accessibility** | None | `prefers-reduced-motion` media query | Kills all motion, resets opacity — keeps content accessible |

## Utility Classes Added

### `.hover-lift`

Gated behind `@media (hover: hover) and (pointer: fine)`. Animates only `transform` and `box-shadow` with `--ease-out`. Used on pitch cards and shark cards.

```css
@media (hover: hover) and (pointer: fine) {
  .hover-lift {
    transition: transform 200ms var(--ease-out), box-shadow 200ms var(--ease-out);
  }
  .hover-lift:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px -12px rgba(0, 0, 0, 0.08);
  }
}
```

### `.pressable`

Subtle scale-down on `:active` with proper eased transition. Used on all buttons, links-as-buttons, and toggles.

```css
.pressable {
  transition: transform 160ms var(--ease-out);
}
.pressable:active {
  transform: scale(0.97);
}
```

## Files Modified

| File | Changes |
|---|---|
| `app/globals.css` | Easing vars, stagger timing, hover-lift, pressable, reduced-motion |
| `components/ui/pitch-card.tsx` | `transition-all` → `.hover-lift`, color transition 150ms |
| `components/ui/shark-card.tsx` | `transition-all` → `.hover-lift`, color transition 150ms |
| `components/ui/theme-toggle.tsx` | `active:scale-[0.96]` → `.pressable` |
| `components/nav.tsx` | Animated mobile menu, hamburger rotation, 150ms transitions |
| `components/footer.tsx` | 150ms color transitions |
| `components/search/search-bar.tsx` | `transition-all` → specific `border-color,box-shadow` |
| `components/search/filter-bar.tsx` | `transition-all` → specific `border-color,box-shadow` |
| `app/page.tsx` | CTAs: `.pressable`, 150ms transitions |
| `app/error.tsx` | Button: `.pressable` |
| `app/not-found.tsx` | Button: `.pressable` |
| `app/pitches/[slug]/page.tsx` | Shark links: `.pressable` |
| `app/compare/compare-client.tsx` | Select inputs: specific transition properties |

## Design Principles Applied

1. **Never use `transition-all`** — specify exact properties to skip layout/paint
2. **Never use `ease-in` for UI** — starts slow, feels sluggish; `ease-out` gives instant feedback
3. **Gate hover behind media query** — touch devices trigger false hover on tap
4. **Stagger delays: 30-80ms** — long delays make the interface feel slow
5. **UI animations under 300ms** — a 150ms color change feels more responsive than 200ms
6. **`.pressable` on every button** — buttons must feel responsive to press
7. **`prefers-reduced-motion`** — animations can cause motion sickness; respect the preference
8. **CSS transitions over keyframes for dynamic UI** — transitions can be interrupted and retargeted mid-animation
