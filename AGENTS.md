# AGENTS.md — Travel Website

Guidance for AI coding agents (Claude Code, Codex, etc.) working in this repo.
See `CLAUDE.md` for the full project brief, stack, and conventions.

---

## Project at a Glance

Premium, futuristic, AI-powered global travel platform built with Next.js + TypeScript + Tailwind + Three.js. Full booking flow for flights, hotels, visas, and travel packages, plus user and admin dashboards.

Read `project_plan.md` for the full product specification.

---

## Build & Verify

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build — must pass before PR
pnpm lint         # eslint
pnpm typecheck    # tsc --noEmit
```

Always run `pnpm typecheck` and `pnpm lint` before declaring a task complete.

---

## Code Style

- **Language:** TypeScript strict mode — no `any` without justification
- **Components:** Functional, server components by default; `"use client"` only when required
- **Styling:** Tailwind utility classes; extract to component when 3+ reuses
- **Naming:** PascalCase for components, camelCase for utils, kebab-case for file names in `app/`
- **Imports:** Absolute imports via `@/*` alias
- **Comments:** Only when *why* is non-obvious; don't narrate *what*

---

## Directory Layout

```
app/
  (marketing)/        # public pages
  (auth)/             # login, signup, forgot
  (dashboard)/        # user dashboard
  (admin)/            # admin panel
  api/                # route handlers
components/
  ui/                 # shadcn primitives
  shared/             # reusable cross-page components
  three/              # Three.js / R3F scenes (dynamic imported)
  sections/           # homepage section components
lib/                  # utils, db client, auth config
hooks/                # custom react hooks
styles/               # globals.css, tailwind config
prisma/               # schema, migrations
public/               # static assets
```

---

## Mandatory Skills

When invoked for matching work, agents **must** use these skills:

- **`ui-ux-pro-max`** — any UI, component, page, or styling work
- **`frontend-design`** — distinctive frontend interfaces, landing pages
- **`fetch-library-docs`** — before writing code against Next.js, Prisma, Framer Motion, Three.js, R3F, ShadCN, NextAuth, Stripe
- **`claude-api`** — any AI/Claude integration work
- **`stripe:stripe-best-practices`** — any payment, checkout, or subscription work
- **`security-review`** — before merging auth, payment, or admin changes

---

## Agent Workflow Rules

1. **Plan before code.** For multi-file or architectural tasks, propose a plan first.
2. **Search first, read second.** Use Grep/Glob to locate code; do not scan the codebase.
3. **Scoped edits only.** Touch the minimum number of files.
4. **No half-finished implementations.** Either finish or leave the file unchanged.
5. **No speculative abstractions.** Build for the current requirement only.
6. **No fake "test passed" claims.** If you cannot run/verify UI, say so explicitly.
7. **Match the aesthetic.** Futuristic luxury, glassmorphism, cinematic motion — not generic SaaS.
8. **Respect performance budgets.** Lazy-load 3D, optimize images, code-split.
9. **Both themes.** Verify dark + light mode for every UI change.
10. **A11y is not optional.** Keyboard nav, ARIA, contrast, `prefers-reduced-motion`.

---

## Security

- Never commit secrets — use `.env.local`, document required keys in `.env.example`
- Validate all user input with Zod at the boundary
- Sanitize anything rendered into HTML
- Use parameterized queries via Prisma — never raw string concat
- Stripe: use restricted keys, verify webhook signatures
- Auth: enforce session checks in server components and route handlers

---

## PR / Commit Conventions

- Conventional commits: `feat:`, `fix:`, `refactor:`, `style:`, `docs:`, `perf:`, `chore:`
- One logical change per commit
- PR description: what changed, why, screenshots for UI, test plan
- Never `--no-verify`, never `--force` push to main

---

## Owner / Contact

- **Owner:** Muhammad Sami — Founder, Marsa Empower
- **Email:** m.samiwaseem1234@gmail.com
- **Review pipeline:** Claude Code authors → Codex reviews
