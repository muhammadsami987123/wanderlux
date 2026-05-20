# Wanderlux — Design System (MASTER)

> Source of truth for all UI work. Where luxury meets the world.
> Generated using `ui-ux-pro-max` reasoning rules. Override per-page in `design-system/pages/<page>.md`.

---

## 1. Brand Pillars

| Pillar | Meaning |
|---|---|
| **Cinematic** | Every scroll feels like a tracking shot. Depth, parallax, lighting. |
| **Luxurious** | Generous whitespace. Editorial typography. No clutter. |
| **Futuristic** | Glassmorphism, neon edges, subtle holographic gradients, 3D depth. |
| **Trustworthy** | Clear pricing, security cues, smooth performance, real testimonials. |
| **Worldly** | Globe motifs, place names, multi-cultural imagery, language hints. |

---

## 2. Pattern & Style

- **Primary pattern:** Hero-centric immersive landing → editorial section flow → utility surfaces (dashboard/admin).
- **Visual style:** **Dark-first glassmorphism** with cinematic aurora gradients, soft volumetric shadows, faint grain noise, neon-accented borders.
- **Light mode:** Warm ivory canvas with frosted glass cards and cooler accent gradients. NOT a pure inversion — co-designed.
- **Effects pack:** `backdrop-blur-xl`, `bg-white/5`, `border-white/10`, `shadow-[0_0_40px_-10px_rgba(110,168,254,0.45)]`, `mix-blend-screen` highlights.

---

## 3. Color Tokens

All colors live in `app/globals.css` as HSL CSS variables, themed per mode. Tailwind reads them via `tailwind.config.ts`.

### Dark (primary)

| Token | Hex | HSL | Role |
|---|---|---|---|
| `--background` | `#06070C` | `230 35% 4%` | Page canvas |
| `--background-elevated` | `#0B0E18` | `227 27% 7%` | Elevated panels |
| `--foreground` | `#F4F6FB` | `220 33% 97%` | Primary text |
| `--muted` | `#1A1F2E` | `223 26% 14%` | Muted surface |
| `--muted-foreground` | `#9AA3B7` | `224 14% 66%` | Secondary text |
| `--border` | `#1F2436` | `226 27% 17%` | Hairline borders |
| `--card` | `#0E1322` | `224 39% 9%` | Card base |
| `--primary` | `#6EA8FE` | `217 98% 71%` | Sky / brand accent |
| `--primary-foreground` | `#020617` | `222 47% 4%` | On primary |
| `--accent` | `#A78BFA` | `258 92% 76%` | Aurora violet |
| `--accent-2` | `#22D3EE` | `188 86% 53%` | Aurora cyan |
| `--gold` | `#F4C77B` | `36 86% 72%` | Luxury accent |
| `--success` | `#34D399` | `156 64% 52%` | Confirm |
| `--warning` | `#FBBF24` | `43 96% 56%` | Alert |
| `--destructive` | `#F87171` | `0 91% 71%` | Danger |

### Light

| Token | Hex | Role |
|---|---|---|
| `--background` | `#FAF8F3` | Ivory canvas |
| `--background-elevated` | `#FFFFFF` | Card |
| `--foreground` | `#0B0E18` | Primary text |
| `--muted` | `#EFEAE0` | Muted |
| `--muted-foreground` | `#56607A` | Secondary text |
| `--border` | `#E5DFD2` | Border |
| `--primary` | `#2563EB` | Brand blue |
| `--accent` | `#7C3AED` | Violet |
| `--accent-2` | `#0891B2` | Cyan |
| `--gold` | `#B7791F` | Luxury accent |

### Signature gradients

```css
--gradient-aurora: linear-gradient(135deg, #6EA8FE 0%, #A78BFA 45%, #22D3EE 100%);
--gradient-sunset: linear-gradient(120deg, #F4C77B 0%, #F472B6 50%, #A78BFA 100%);
--gradient-globe:  radial-gradient(circle at 30% 30%, #6EA8FE 0%, #1E1B4B 60%, #020617 100%);
--gradient-night-sky: linear-gradient(180deg, #06070C 0%, #0F1530 60%, #1B1147 100%);
```

---

## 4. Typography

| Role | Family | Weight | Size (rem) | Tracking |
|---|---|---|---|---|
| Display | **Playfair Display** | 600 | 4.5–7 (clamp) | -0.03em |
| Heading | **Inter** | 600 | 1.5–3 | -0.02em |
| Body | **Inter** | 400 | 1rem (16px) | 0 |
| Eyebrow / label | **Inter** | 500, uppercase | 0.75 | 0.18em |
| Mono / meta | **JetBrains Mono** | 400 | 0.875 | 0 |

Loaded via `next/font/google` in `app/layout.tsx`. Each gets a CSS variable: `--font-display`, `--font-sans`, `--font-mono`.

Type scale (Tailwind): `text-xs` 12 / `text-sm` 14 / `text-base` 16 / `text-lg` 18 / `text-xl` 20 / `text-2xl` 24 / `text-3xl` 30 / `text-4xl` 36 / `text-5xl` 48 / `text-6xl` 60 / `text-7xl` 72.

Body line-height **1.65**, headings **1.1**. Max line length **65ch** for prose.

---

## 5. Spacing, Radius, Elevation

- Spacing rhythm: **4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128px** (Tailwind 1, 2, 3, 4, 6, 8, 12, 16, 24, 32).
- Section vertical padding: `py-24 md:py-32 lg:py-40`.
- Container: `max-w-7xl mx-auto px-6 lg:px-10`.
- Radii: `rounded-lg` (cards 12px), `rounded-2xl` (heroes 24px), `rounded-3xl` (feature cards 32px), `rounded-full` (pills, avatars).
- Elevation scale:
  - `shadow-glass-sm` — subtle ambient (cards at rest)
  - `shadow-glass-md` — hover lift
  - `shadow-aurora` — feature CTA (uses primary glow)
  - `shadow-gold` — luxury accent

---

## 6. Glassmorphism System

Three tiers — pick the one that matches hierarchy.

```tsx
// Tier 1 — Floating chrome (navbar, search bar)
"backdrop-blur-2xl bg-white/[0.04] border border-white/10 shadow-[0_8px_40px_-12px_rgba(2,6,23,0.6)]"

// Tier 2 — Content card (destination, hotel, package)
"backdrop-blur-xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.08] hover:border-white/20"

// Tier 3 — Feature panel (visa workflow, founder)
"backdrop-blur-3xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10"
```

Always layer over a **gradient background or imagery** — glass over flat solid color reads as gray and breaks the effect.

---

## 7. Motion System

- Micro-interactions: **180ms**, `cubic-bezier(0.22, 1, 0.36, 1)`.
- Page reveal: **600ms** with 60ms stagger on children.
- Parallax depth: hero foreground translates `-y-12` over 100vh scroll; mid `-y-6`; sky `-y-2`.
- Press feedback: `scale-[0.98]` on tappable cards; CTAs use scale + glow.
- **Respect `prefers-reduced-motion`** everywhere — Framer Motion `MotionConfig` wrapper handles this globally.
- Three.js / R3F: cap dpr to `[1, 2]`, pause render when offscreen via `frameloop="demand"` for non-hero scenes.

**Stagger choreography rule:** Stagger 30–50ms per item; enter from below+fade; exit faster than enter.

---

## 8. Iconography

- **Lucide React** only. Stroke 1.5–1.75. Sizes `h-4 w-4 / h-5 w-5 / h-6 w-6`.
- Never emoji as a structural icon.
- Filled vs outline: outline for navigation; filled only for active/selected tabs.

---

## 9. Imagery Direction

- **Photography:** Wide cinematic vistas, golden-hour, aerial, no stock-faces. Always with subtle gradient overlay for text legibility.
- **3D:** Low-poly stylized airplane, soft volumetric clouds, abstract globe (no realistic Earth photo — keeps performance high and feels custom).
- **Illustration:** Reserved for empty states and onboarding only.

---

## 10. Component Anatomy

### Card (Destination)
```
[ image 16:10 cover, parallax on hover ]
[ pill: country flag + name ]   [ rating ]
[ title — Playfair, text-2xl ]
[ meta row: nights · from $X · season ]
[ CTA arrow on hover ]
```

### Hero
```
[ Three.js globe + airplane backdrop, behind ]
[ Eyebrow chip ]
[ Display headline w/ gradient sweep on key word ]
[ Subhead, max-w-2xl ]
[ Glass search bar: From / To / Dates / Travelers / Search CTA ]
[ Trust strip: 50k+ travelers, 120+ countries, 4.9★ ]
```

### Section Heading
```
[ Eyebrow ]
[ H2 — Playfair, with one gradient word ]
[ Lede paragraph ]
```

---

## 11. Anti-Patterns (Avoid)

- ❌ Pure black `#000` background — use `#06070C` for depth.
- ❌ Glass on flat color — needs gradient/image behind.
- ❌ More than **one** primary CTA per viewport.
- ❌ Emoji icons.
- ❌ `<div onClick>` instead of a button.
- ❌ Animating `width`/`height`/`top`/`left` — transform/opacity only.
- ❌ Disabling motion entirely for `prefers-reduced-motion` — keep fades, drop translations.
- ❌ Color-only meaning (error red without icon/label).
- ❌ Generic stock photography of smiling people in headsets.
- ❌ Hover-only interactions for primary functions (mobile breaks).

---

## 12. Accessibility Checklist (per component)

- [ ] 4.5:1 contrast verified in **both** themes
- [ ] Focus ring: `focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background`
- [ ] Touch targets ≥ 44×44
- [ ] Semantic HTML (button / a / nav / main / section)
- [ ] Alt text on every meaningful image
- [ ] Keyboard reachable, tab order matches visual order
- [ ] Reduced motion fallback
- [ ] Screen-reader label on icon-only buttons

---

## 13. Performance Budget

- LCP < 2.5s on slow 4G
- CLS < 0.05
- TBT < 200ms
- 3D scenes lazy-loaded with `dynamic(() => ..., { ssr: false })`
- Hero scene `<HeroScene />` < 250KB JS gzipped
- All images via `next/image` with explicit width/height or `fill` + `aspect-ratio`
- Defer below-the-fold motion until in viewport

---

## 14. Page-Level Override Convention

When a page needs to deviate, create `design-system/pages/<route>.md` with the delta only (e.g., admin uses denser spacing, lighter glass, more data-table emphasis). All else inherits from MASTER.
