---
name: ui-ux-pro-max
description: UI/UX design intelligence for this travel platform. Enforces futuristic luxury aesthetic — glassmorphism, cinematic gradients, premium motion, dark-first theme. Use for any UI, component, layout, color, typography, or interaction work. Triggers on: build/design/create/implement/review/fix/improve UI, page, section, component, card, form, navbar, modal, dashboard.
---

# UI/UX Pro Max — Travel Platform Edition

Local pointer skill that locks in the design language for this project. When the global `ui-ux-pro-max` skill is invoked here, follow these project-specific rules in addition to the global guidance.

## Design Language (non-negotiable)

- **Aesthetic:** Futuristic luxury travel — cinematic, premium, immersive
- **Base style:** Dark-first with glassmorphism + soft layered gradients
- **Depth:** Soft shadows, layered cards, floating elements, subtle parallax
- **Lighting:** Dynamic glow, gradient borders, accent highlights on hover
- **Motion:** Smooth 60fps — Framer Motion for UI, GSAP for scroll, Lottie for icons, Three.js / R3F for 3D
- **Typography:** Modern geometric or display serif for headings, clean sans for body; generous tracking on headings
- **Iconography:** Lucide or Phosphor — outline weight, never mixed sets

## Color Tokens (starter)

```
--bg-base:        #060815   /* deep night */
--bg-elev:        #0B1024   /* card base */
--bg-glass:       rgba(255,255,255,0.06)
--border-glass:   rgba(255,255,255,0.12)
--text-primary:   #F5F7FF
--text-muted:     #9AA3BF
--accent:         #7C5CFF   /* electric violet */
--accent-2:       #22D3EE   /* cyan */
--accent-warm:    #FFB86B   /* sunset gold */
--success:        #34D399
--danger:         #FB7185
```

Light mode: invert backgrounds to off-white (`#F7F8FC`) with the same accents at slightly lower saturation.

## Component Patterns

- **Glass card:** `bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_8px_40px_-12px_rgba(124,92,255,0.35)]`
- **Primary CTA:** Gradient (violet → cyan), shimmer on hover, micro-scale on press
- **Inputs:** Floating labels, focus ring with accent glow, glass background
- **Section padding:** `py-24 md:py-32` for marketing sections
- **Container:** `max-w-7xl mx-auto px-6 lg:px-8`

## Motion Defaults

- Entry: fade + 12px translate-y, 600ms, `easeOut`
- Hover lift: `-translate-y-1` + shadow expansion, 200ms
- Scroll reveals: stagger 80ms between siblings
- Always respect `prefers-reduced-motion` — disable transforms, keep opacity

## Required Per UI Task

1. Check both **dark and light** mode
2. Verify **mobile / tablet / desktop** breakpoints
3. Confirm **keyboard navigation** and **focus rings**
4. Add **ARIA labels** for icon-only buttons
5. Use **`next/image`** with width/height — no raw `<img>`
6. Lazy-load anything below the fold or 3D scenes

## When to Escalate

- New page section without a referenced design → propose 2-3 layout options first
- 3D / WebGL scene → outline scope (assets, perf budget) before implementing
- Color or typography deviation → justify and update tokens above

## Reference

Full project brief: `../../../project_plan.md`
Architecture & conventions: `../../../CLAUDE.md`
