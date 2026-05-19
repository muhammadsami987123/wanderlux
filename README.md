# Wanderlux

> **Where luxury meets the world.**
> A premium AI-powered global travel platform — flights, hotels, visas, and cinematic destination experiences in one futuristic ecosystem.

<p align="left">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-000?logo=next.js&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="Three.js" src="https://img.shields.io/badge/Three.js-r171-000?logo=three.js&logoColor=white" />
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer%20Motion-11-FF0080" />
  <img alt="Prisma" src="https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white" />
  <img alt="License" src="https://img.shields.io/badge/license-MIT-22c55e" />
  <img alt="PRs Welcome" src="https://img.shields.io/badge/PRs-welcome-7c5cff" />
</p>

---

## ✨ Overview

**Wanderlux** is a next-generation travel platform that transforms how people discover, plan, and book global journeys. It combines a cinematic, glassmorphic UI with real-time booking flows, AI-powered recommendations, and immersive 3D destination previews.

Designed to feel like a billion-dollar luxury travel brand — not a template.

---

## 🌍 Features

### Public Experience
- 🛫 **Flight Booking** — advanced search, date picker, passenger selection, live-style pricing
- 🏨 **Hotel Booking** — premium cards, ratings, reviews, filters, image galleries
- 📄 **Visa Assistance** — country-wise requirements, step-by-step workflow, document upload
- 🎒 **Travel Packages** — curated luxury, group, and solo trips with seasonal offers
- 🌐 **Destinations Explorer** — interactive globe + 3D destination previews
- 📖 **Travel Guides & Blog** — SEO-optimized content
- 💬 **Live Chat & Support** — interactive world map, contact forms

### User Account
- 🔐 Login / Signup / Forgot Password / Social Login
- 📊 Personal dashboard
- 📦 Booking history & tracking
- 🔔 Notifications
- ⚙️ Profile settings

### Admin Panel
- 📈 Analytics & revenue charts
- 🧳 Booking & package management
- 👥 User management
- 🛂 Visa application review
- 📝 CMS

---

## 🎨 Design Language

- **Aesthetic:** Futuristic luxury — cinematic, premium, immersive
- **Style:** Dark-first glassmorphism + soft gradients + layered depth
- **Palette:** Midnight base · Electric violet · Cyan · Sunset gold
- **Motion:** 60fps Framer Motion + GSAP scroll + Lottie + Three.js 3D
- **Modes:** Dark + Light (both polished)
- **Accessibility:** Keyboard nav, ARIA, contrast-safe, `prefers-reduced-motion`

---

## 🧱 Tech Stack

| Layer        | Tools |
|--------------|-------|
| Framework    | Next.js 15 (App Router), React 19, TypeScript |
| Styling      | Tailwind CSS, ShadCN UI, `tailwind-merge`, `cva` |
| Animation    | Framer Motion, GSAP, Lottie |
| 3D / WebGL   | Three.js, React Three Fiber, Drei |
| Auth         | NextAuth (Email + Social) |
| Database     | PostgreSQL + Prisma |
| Payments     | Stripe |
| Forms        | React Hook Form + Zod |
| State        | Zustand |
| Media        | Cloudinary |
| Deployment   | Vercel |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20
- **pnpm** ≥ 9 (recommended) — `npm i -g pnpm`
- **PostgreSQL** database (local or hosted — Neon, Supabase, Railway)

### Install

```bash
git clone https://github.com/muhammadsami987123/wanderlux.git
cd wanderlux
pnpm install
```

### Environment

Copy the example env file and fill in your keys:

```bash
cp .env.example .env.local
```

See [`.env.example`](./.env.example) for all required variables.

### Database

```bash
pnpm db:generate    # generate Prisma client
pnpm db:push        # push schema to your database
pnpm db:studio      # open Prisma Studio
```

### Run

```bash
pnpm dev            # http://localhost:3000
```

### Build

```bash
pnpm build
pnpm start
```

---

## 📜 Scripts

| Command              | What it does |
|----------------------|--------------|
| `pnpm dev`           | Start dev server |
| `pnpm build`         | Production build |
| `pnpm start`         | Run production build |
| `pnpm lint`          | ESLint |
| `pnpm lint:fix`      | ESLint + autofix |
| `pnpm format`        | Prettier write |
| `pnpm format:check`  | Prettier check |
| `pnpm typecheck`     | `tsc --noEmit` |
| `pnpm db:push`       | Prisma schema → DB |
| `pnpm db:studio`     | Prisma Studio UI |

---

## 📁 Project Structure

```
wanderlux/
├── app/
│   ├── (marketing)/        # public pages
│   ├── (auth)/             # login, signup, forgot
│   ├── (dashboard)/        # user dashboard
│   ├── (admin)/            # admin panel
│   └── api/                # route handlers
├── components/
│   ├── ui/                 # shadcn primitives
│   ├── shared/             # cross-page components
│   ├── sections/           # homepage section blocks
│   └── three/              # R3F / Three.js scenes
├── lib/                    # utils, db, auth config
├── hooks/                  # custom hooks
├── prisma/                 # schema & migrations
├── public/                 # static assets
├── styles/                 # globals.css
├── .claude/                # Claude Code project config
├── CLAUDE.md               # AI agent guidance
├── AGENTS.md               # agent workflow rules
└── project_plan.md         # full product brief
```

---

## 🗺️ Roadmap

- [ ] Scaffold Next.js + Tailwind + ShadCN
- [ ] Auth flow (NextAuth + social)
- [ ] Homepage sections (Hero → Contact)
- [ ] Flight & hotel search MVP
- [ ] Visa assistance workflow
- [ ] Travel packages CMS
- [ ] User dashboard
- [ ] Admin panel + analytics
- [ ] Stripe payments
- [ ] 3D globe + destination scenes
- [ ] AI travel assistant
- [ ] Mobile app (React Native)

---

## 🤝 Contributing

We love contributions. Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) and the [Code of Conduct](./CODE_OF_CONDUCT.md) before opening a PR.

For AI coding agents (Claude Code, Codex, etc.) see [`AGENTS.md`](./AGENTS.md) and [`CLAUDE.md`](./CLAUDE.md).

---

## 🔐 Security

Found a vulnerability? Please **do not** open a public issue. See [`SECURITY.md`](./SECURITY.md) for responsible disclosure.

---

## 📄 License

[MIT](./LICENSE) © 2026 [Muhammad Sami](https://muhammad-sami.vercel.app)

---

## 👤 Author

**Muhammad Sami** — Founder, Marsa Empower · AI Agent Engineer · Full-Stack Developer

- 🌐 Portfolio · [muhammad-sami.vercel.app](https://muhammad-sami.vercel.app)
- 💼 LinkedIn · [muhammad-sami--](https://www.linkedin.com/in/muhammad-sami--)
- 🐙 GitHub · [muhammadsami987123](https://github.com/muhammadsami987123)
- 𝕏 Twitter · [@MSAMIWASEEM1](https://x.com/MSAMIWASEEM1)
- 📧 m.samiwaseem1234@gmail.com

---

<p align="center">
  <sub>Built with obsession in Karachi 🇵🇰 — Wanderlux © 2026</sub>
</p>
