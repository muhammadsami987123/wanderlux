# CLAUDE.md — Travel Website Project

This file provides guidance to Claude Code when working in this repository.

## Project Overview

**Name:** Premium AI-Powered Global Travel Platform
**Type:** Full-stack, multi-page travel ecosystem
**Goal:** Transform an outdated travel landing page into a futuristic, luxury, cinematic AI-powered travel platform with end-to-end booking, visa, and travel management functionality.

See `project_plan.md` for the full product brief.

---

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS + ShadCN UI
- **Animations:** Framer Motion, GSAP, Lottie
- **3D / WebGL:** Three.js + React Three Fiber
- **Auth:** NextAuth (Email + Social Login)
- **Database:** PostgreSQL + Prisma
- **Payments:** Stripe
- **Media:** Cloudinary
- **Deployment:** Vercel

---

## Design System

- **Theme:** Futuristic luxury travel — glassmorphism, soft gradients, cinematic depth
- **Modes:** Dark + Light mode (dark is the primary aesthetic)
- **Typography:** Modern, premium, generous spacing
- **Motion:** Smooth 60fps animations, parallax, scroll-triggered reveals
- **Interactions:** Hover lift, dynamic lighting, floating UI elements, interactive cards

**ALWAYS use the `ui-ux-pro-max` skill** for any UI/component work to enforce consistency, modern UX patterns, and the premium design language.

---

## Pages & Routes

**Public**
- `/` — Homepage (Hero, Destinations, Flights, Hotels, Visa, Packages, Why Us, Testimonials, Founder, Contact)
- `/about`, `/services`, `/destinations`, `/flights`, `/hotels`, `/visa`, `/packages`, `/blog`, `/faqs`, `/contact`

**Auth**
- `/login`, `/signup`, `/forgot-password`

**User Dashboard**
- `/dashboard`, `/dashboard/bookings`, `/dashboard/notifications`, `/dashboard/profile`

**Admin**
- `/admin` — Bookings, Users, Analytics, Revenue, Packages, Visa Apps, CMS

---

## Architecture Conventions

- **App Router:** Use `app/` directory with route groups: `(marketing)`, `(auth)`, `(dashboard)`, `(admin)`
- **Components:** Co-locate small, page-specific components; share reusable ones in `components/ui` (ShadCN) and `components/shared`
- **Server Components by default**, mark `"use client"` only when needed (animation hooks, browser APIs)
- **3D scenes:** Isolate in `components/three/` with dynamic import + `ssr: false`
- **State:** Zustand for client state; React Query (or Next.js cache) for server state
- **Forms:** React Hook Form + Zod validation
- **API routes:** `app/api/*` for internal endpoints; Server Actions for mutations where appropriate

---

## Performance Requirements

- 60fps animations — debounce/throttle heavy effects
- Lazy-load 3D scenes, heavy images, and below-the-fold sections
- `next/image` for all images with Cloudinary loader
- Code-split per route; keep bundle lean
- Accessibility: keyboard nav, ARIA, color contrast, reduced-motion support
- Mobile-first responsive — test breakpoints sm/md/lg/xl/2xl
- SEO: metadata API, sitemap, robots, structured data per page

---

## Smart Code Editing Rules (from global config)

1. **Minimal file reading** — only touch files directly related to the task
2. **Search first** — use Grep/Glob to locate relevant code before opening files
3. **Scoped edits** — make precise changes, preserve working logic
4. **No redundant reads** — don't re-load files already in context
5. **Token efficiency** — avoid scanning unrelated modules
6. **UI work** — always invoke `ui-ux-pro-max` skill

---

## Commands (once set up)

```bash
pnpm dev          # Start dev server
pnpm build        # Production build
pnpm lint         # ESLint
pnpm typecheck    # TypeScript check
pnpm db:push      # Prisma schema push
pnpm db:studio    # Prisma Studio
```

---

## Definition of Done

A feature is complete when:
- Visually matches the futuristic luxury aesthetic
- Animations are smooth at 60fps
- Fully responsive across mobile/tablet/desktop
- Accessible (keyboard, screen reader, reduced-motion)
- Dark + Light mode both verified
- No TypeScript or lint errors
- Tested in browser (golden path + edge cases)
