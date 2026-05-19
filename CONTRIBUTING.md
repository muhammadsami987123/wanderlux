# Contributing to Wanderlux

Thanks for your interest in making **Wanderlux** better! 🌍✨
This guide explains how to contribute code, design, content, or ideas.

By participating, you agree to follow our [Code of Conduct](./CODE_OF_CONDUCT.md).

---

## Ways to Contribute

- 🐛 **Report a bug** — open an [issue](https://github.com/muhammadsami987123/wanderlux/issues/new?template=bug_report.yml)
- ✨ **Request a feature** — open a [feature request](https://github.com/muhammadsami987123/wanderlux/issues/new?template=feature_request.yml)
- 🛠 **Send a pull request** — fix a bug, build a feature, polish UI
- 🎨 **Improve design** — propose UI/UX upgrades with screenshots or Figma links
- 📚 **Improve docs** — typos, clarifications, new guides

---

## Getting Started

```bash
# 1. Fork the repo on GitHub, then:
git clone https://github.com/<your-username>/wanderlux.git
cd wanderlux

# 2. Install
pnpm install

# 3. Set env
cp .env.example .env.local

# 4. Create a branch
git checkout -b feat/your-feature

# 5. Run dev
pnpm dev
```

---

## Branch Naming

| Prefix       | Use case |
|--------------|----------|
| `feat/`      | New feature |
| `fix/`       | Bug fix |
| `refactor/`  | Internal restructuring, no behavior change |
| `perf/`      | Performance improvement |
| `style/`     | UI / styling only |
| `docs/`      | Documentation |
| `chore/`     | Tooling, deps, config |
| `test/`      | Tests only |

Example: `feat/hero-3d-airplane`, `fix/visa-form-validation`.

---

## Commit Style

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add interactive globe to destinations page
fix: correct flight date-picker timezone handling
refactor: extract hotel card into shared component
perf: lazy-load Three.js scene below the fold
docs: update README run instructions
```

One logical change per commit. Keep messages imperative and concise.

---

## Pull Request Checklist

Before opening a PR, make sure:

- [ ] Branch is up to date with `main`
- [ ] `pnpm lint` passes
- [ ] `pnpm typecheck` passes
- [ ] `pnpm build` succeeds
- [ ] UI verified in **both dark + light mode**
- [ ] Responsive on **mobile / tablet / desktop**
- [ ] Keyboard navigation + focus states work
- [ ] `prefers-reduced-motion` respected for animations
- [ ] No console errors or warnings
- [ ] Screenshots / screen recordings attached for UI changes
- [ ] Linked issue (if applicable): `Closes #123`

PRs are reviewed by the maintainer (and Codex, for AI-authored changes).

---

## Code Style

- **TypeScript strict** — no `any` without justification
- **Server components by default** — `"use client"` only when required
- **Tailwind utilities first** — extract to component when reused 3+ times
- **Naming:** PascalCase components, camelCase utils, kebab-case files in `app/`
- **Absolute imports** via `@/*` alias
- **Comments:** only when *why* is non-obvious; never narrate *what*
- **No half-finished code** — either complete or leave the file unchanged

Format with Prettier (`pnpm format`) and lint (`pnpm lint:fix`) before pushing.

---

## Design Contributions

Wanderlux has a strict design language — futuristic luxury, glassmorphism, cinematic motion. See:

- [`.claude/skills/ui-ux-pro-max/SKILL.md`](./.claude/skills/ui-ux-pro-max/SKILL.md) — tokens, components, motion defaults
- [`CLAUDE.md`](./CLAUDE.md) — design system summary

Deviations must be justified in the PR description.

---

## For AI Coding Agents

If you're an AI agent (Claude Code, Codex, Cursor) contributing here, read:

- [`AGENTS.md`](./AGENTS.md) — workflow rules
- [`CLAUDE.md`](./CLAUDE.md) — project context
- Use the **`ui-ux-pro-max`** skill for any UI work
- Use **`fetch-library-docs`** before writing code against external libraries

---

## Reporting Security Issues

**Do not** open public issues for security vulnerabilities. See [`SECURITY.md`](./SECURITY.md) for the responsible disclosure process.

---

## Questions?

Open a [Discussion](https://github.com/muhammadsami987123/wanderlux/discussions) or email **m.samiwaseem1234@gmail.com**.

Thanks for helping build Wanderlux. 💜
