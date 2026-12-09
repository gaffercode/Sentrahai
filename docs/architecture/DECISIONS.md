# Architecture Decision Inventory — Sentraverse

> Evidence-based decision register derived strictly from existing ADRs, configuration files, and codebase structure. No historical rationale is fabricated beyond recorded evidence.

---

## 1. Recorded Architectural Decision Records (ADRs)

| ID | Title | Status | Source | Summary |
|---|---|---|---|---|
| ADR-001 | Next.js App Router with React 19 | Accepted (historical baseline 2026-01-15) | [docs/adr-001-nextjs-app-router.md](../adr-001-nextjs-app-router.md) | Selected Next.js App Router, React 19, strict TypeScript, Tailwind CSS v4 `@theme`, and client components for animation-heavy UI. Note: originally authored when Railway deployment and zero API routes were assumed; see reconciliation items below. |

---

## 2. Code-Evidenced Structural Decisions

| Decision | Evidence in Repo | Trade-offs & Consequences |
|---|---|---|
| **Webpack default for `dev` & `build`** | [package.json](../../package.json) (`"dev": "next dev --webpack"`, `"build": "next build --webpack"`), [next.config.mjs](../../next.config.mjs) (`useLightningcss: false`) | Avoids experimental Turbopack/LightningCSS instability with GSAP/Tailwind v4 while retaining `"dev:turbo"` as opt-in. |
| **Hoisted standalone `pnpm` workspace + transitive security overrides** | [pnpm-workspace.yaml](../../pnpm-workspace.yaml) (`packages: []`, `nodeLinker: hoisted`, `overrides` for `postcss >=8.5.23`, `sharp >=0.35.4`) | Prevents workspace symlinks inside the capsule and pins patched transitive versions of `postcss` and `sharp`. |
| **Static-first content modules (no database)** | [app/insights/data.ts](../../app/insights/data.ts), [components/sentrapedia/diseases-data.ts](../../components/sentrapedia/diseases-data.ts), [components/ekosistem/data.ts](../../components/ekosistem/data.ts) | Zero database operational overhead and zero PHI persistence risk; content updates require a code change and rebuild. |
| **Conditional reverse-proxy rewrites for external Sentra apps** | [next.config.mjs](../../next.config.mjs) (`rewrites()` for `/asisten-medis/*` and `/dashboard/*`) | Allows `sentrahai.com` to mount Assistverse and Dashboard under one domain without coupling their codebases; WebSocket upgrades still require edge proxy configuration. |
| **Split of 3D/canvas neural journey into separate capsule** | Sibling capsule `projects/healthcare/sentraverse-neural`; restored 16-component landing in [app/page.tsx](../../app/page.tsx) | Keeps this landing site focused on marketing, Sentrapedia, SentraWiki, and Ekosistem without heavy WebGL frame-sequence assets. |
| **Hard disable of `/api/medical-knowledge` (`503`)** | [app/api/medical-knowledge/route.ts](../../app/api/medical-knowledge/route.ts), [app/api/medical-knowledge/route.test.mjs](../../app/api/medical-knowledge/route.test.mjs) | Explicitly returns `503 DISABLED` during Google exit rather than deleting the route contract prematurely. |
| **Allowlisted external Pilot Login URL validation** | [lib/design-governance.ts](../../lib/design-governance.ts) (`getPilotLoginHref`, `ALLOWED_PILOT_LOGIN_HOSTS`) | Prevents open-redirect injection via `NEXT_PUBLIC_PILOT_LOGIN_URL`; falls back to `/dashboard` on non-HTTPS or unlisted hostnames. |
| **Conditional tab mounting in `ClinicalSuite`** | [components/ClinicalSuite.tsx](../../components/ClinicalSuite.tsx) + [docs/design-governance.md](../design-governance.md) | Only the active clinical tab (`Audrey`, `ClinicalTrajectory`, or `ClinicalPrognosis`) mounts in the DOM, keeping layout height dynamic and avoiding hidden-panel overhead. |

---

## 3. Open Questions & Unresolved Architectural Drift

These discrepancies exist in the current repository and await explicit owner (`Chief`) decision rather than silent edits:

1. **License posture conflict**: [package.json](../../package.json) declares `"license": "ISC"`, whereas [LICENSE](../../LICENSE) is a Proprietary Software License for Sentra Healthcare Solutions.
2. **Hosting target ambiguity**: [.github/workflows/ci.yml](../../.github/workflows/ci.yml) comments and `@vercel/speed-insights` in [app/layout.tsx](../../app/layout.tsx) target Vercel, while comments in [next.config.mjs](../../next.config.mjs) reference Railway and no `vercel.json` or `railway.toml` exists in the repo.
3. **Edge runtime deprecation warning on `/api/sentra-assist`**: Next.js `16.3.6` emits a build warning that `export const runtime = 'edge'` in [app/api/sentra-assist/route.ts](../../app/api/sentra-assist/route.ts) is deprecated in favor of `nodejs`, and the route currently lacks auth/rate-limiting.
4. **Unimplemented `/api/agent-query` shown in Sentrapedia modal**: [app/sentrapedia/page.tsx](../../app/sentrapedia/page.tsx) shows example snippets calling `/api/agent-query`, which has no route handler in `app/api/`.
5. **`.env.example` drift**: [.env.example](../../.env.example) lists unused variables (`NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `DATABASE_URL`, `ANTHROPIC_API_KEY`, `SENTRY_DSN`) while omitting `GEMINI_API_KEY`, `SENTRA_DASHBOARD_URL`, and `SENTRA_ASSISTVERSE_URL`.
6. **Capsule naming vs directory name**: [project.contract.json](../../project.contract.json) uses `"id": "healthcare/sentrahai"`, matching the directory `projects/healthcare/sentrahai` (Gaffer decided the name on 2026-12-09).
7. **Static verification files inside `app/`**: [app/google22238cc24e0d1002.html](../../app/google22238cc24e0d1002.html) and [app/privacy/tiktokDlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk.txt](../../app/privacy/tiktokDlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk.txt) need relocation to `public/` if HTTP serving is required.
8. **CSP `'unsafe-inline'` and `'unsafe-eval'`**: [next.config.mjs](../../next.config.mjs) retains permissive `script-src` directives; nonce-based CSP remains unimplemented.
