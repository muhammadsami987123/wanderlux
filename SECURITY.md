# Security Policy

The **Wanderlux** team takes security seriously. We appreciate responsible disclosure from researchers and users who help keep the platform — and the travelers who use it — safe.

---

## Supported Versions

We provide security updates for the latest released version of Wanderlux. Older versions may not receive fixes.

| Version | Supported          |
|---------|--------------------|
| `main` (latest) | ✅ |
| `< main` | ❌ |

---

## Reporting a Vulnerability

**Please do not open public GitHub issues for security vulnerabilities.**

Instead, report privately via one of these channels:

- 📧 **Email:** [m.samiwaseem1234@gmail.com](mailto:m.samiwaseem1234@gmail.com)
  Use the subject line: `[SECURITY] Wanderlux — <short description>`
- 🔒 **GitHub Private Advisory:** [Report a vulnerability](https://github.com/muhammadsami987123/wanderlux/security/advisories/new)

### What to include

To help us triage quickly, please provide:

1. **Description** — what the vulnerability is
2. **Impact** — what an attacker can do with it
3. **Reproduction steps** — minimal steps, payloads, or PoC code
4. **Affected component** — page, API route, dependency, etc.
5. **Environment** — branch / commit SHA, browser, OS
6. **Suggested fix** (optional) — if you have one in mind

---

## Our Commitment

When you report a vulnerability, we will:

| Timeline | Action |
|----------|--------|
| **Within 48 hours** | Acknowledge receipt of your report |
| **Within 7 days** | Provide an initial assessment and severity rating |
| **Within 30 days** | Aim to release a fix or mitigation for high/critical issues |
| **After fix** | Credit you in the release notes (unless you prefer anonymity) |

We will keep you informed throughout the process and coordinate public disclosure with you.

---

## Scope

### In scope
- The Wanderlux web application (this repository)
- Public API endpoints (`/api/*`)
- Authentication & session handling
- Payment integration (Stripe flow)
- Data handling (PII, booking data, visa documents)
- Dependencies pinned in `package.json`

### Out of scope
- Third-party services (Stripe, Cloudinary, NextAuth providers) — report to the vendor directly
- Social engineering, phishing, or physical attacks
- Volumetric DoS / DDoS
- Issues requiring physical access to a user's device
- Vulnerabilities in outdated browsers
- Self-XSS that requires the victim to paste code into devtools

---

## Responsible Disclosure Guidelines

We ask that you:

- ✅ Give us reasonable time to investigate and patch before public disclosure
- ✅ Avoid privacy violations, data destruction, or service degradation
- ✅ Only interact with accounts you own or have explicit permission to test
- ✅ Not exploit a vulnerability beyond what is necessary to demonstrate it

In return, we will not pursue legal action against researchers who follow these guidelines in good faith.

---

## Hall of Fame

Security researchers who responsibly disclose valid vulnerabilities will be acknowledged here (with their permission):

_No reports yet — be the first!_

---

## Questions?

For non-vulnerability security questions, reach out at [m.samiwaseem1234@gmail.com](mailto:m.samiwaseem1234@gmail.com).

Thank you for helping keep Wanderlux and its travelers safe. 🛡️
