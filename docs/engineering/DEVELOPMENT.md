# Developer Setup & Workflow — Sentraverse

> Reproducible local setup, environment configuration, and content-authoring instructions verified against [package.json](../../package.json) and [project.contract.json](../../project.contract.json).

---

## 1. Prerequisites

| Tool | Required Version | Source of Truth |
|---|---|---|
| Node.js | `>=24 <25` (Node 24 LTS) | [package.json](../../package.json), [project.contract.json](../../project.contract.json), [.github/workflows/ci.yml](../../.github/workflows/ci.yml) |
| pnpm | `11.21.0` | `packageManager` in [package.json](../../package.json) & [pnpm-workspace.yaml](../../pnpm-workspace.yaml) |
| Git | `2.40+` | Standard repository tooling |

> On Windows, always invoke `pnpm` through `node scripts/pnpm.mjs ...` (or ensure `pnpm` is in PATH), because [scripts/pnpm.mjs](../../scripts/pnpm.mjs) wraps cross-platform `spawnSync` safely for contract commands.

---

## 2. Installation

Run from the repository/capsule root:

```bash
node scripts/pnpm.mjs install --frozen-lockfile
```

If the folder was copied, renamed, or moved on disk and `pnpm` aborts with `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY` in a non-interactive shell, set `CI=true` first:

```powershell
# Windows PowerShell
$env:CI = 'true'; node scripts/pnpm.mjs install --frozen-lockfile
```

```bash
# POSIX / bash
CI=true node scripts/pnpm.mjs install --frozen-lockfile
```

---

## 3. Environment Configuration

No environment variables are required to build or run the public marketing pages locally. Optional variables control proxy rewrites, pilot CTA links, the Edge AI endpoint, and Playwright overrides.

### Variables Actually Read by Codebase

| Variable | Required | Scope | Default / Fallback | Read In |
|---|---|---|---|---|
| `GEMINI_API_KEY` | No (required only for `POST /api/sentra-assist`) | Server-only (Edge) | Returns `500` if unset | [app/api/sentra-assist/route.ts](../../app/api/sentra-assist/route.ts) |
| `SENTRA_DASHBOARD_URL` | No | Server-only (`next.config.mjs`) | `/dashboard` rewrite skipped if unset | [next.config.mjs](../../next.config.mjs) |
| `SENTRA_ASSISTVERSE_URL` | No | Server-only (`next.config.mjs`) | `https://site-assist-seven.vercel.app` | [next.config.mjs](../../next.config.mjs) |
| `NEXT_PUBLIC_PILOT_LOGIN_URL` | No | Client-exposed | `/dashboard` (must be relative `/` or allowlisted HTTPS host) | [components/Hero.tsx](../../components/Hero.tsx), [lib/design-governance.ts](../../lib/design-governance.ts) |
| `PORT` | No | Test runner | `3000` | [playwright.config.ts](../../playwright.config.ts) |
| `PLAYWRIGHT_BASE_URL` | No | Test runner | `http://127.0.0.1:${PORT}` | [playwright.config.ts](../../playwright.config.ts) |
| `CI` | No | CI / pnpm / Playwright | `false` | [playwright.config.ts](../../playwright.config.ts) |

> **Warning on [.env.example](../../.env.example):** The existing `.env.example` contains legacy placeholders (`NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `DATABASE_URL`, `ANTHROPIC_API_KEY`, `SENTRY_DSN`) that are **not** read anywhere in the current source code. Never commit `.env` or `.env*.local` files; `.gitignore` ignores them.

---

## 4. Development & Production Commands

| Purpose | Command | Port / Output |
|---|---|---|
| Dev server (webpack, default) | `node scripts/pnpm.mjs run dev` | `http://localhost:3000` |
| Dev server (Turbopack) | `node scripts/pnpm.mjs run dev:turbo` | `http://localhost:3000` |
| Production build | `node scripts/pnpm.mjs run build` | Generates `.next/` and `.next/BUILD_ID` |
| Production start | `node scripts/pnpm.mjs run start` | `http://127.0.0.1:4340` |
| Typecheck | `node scripts/pnpm.mjs run typecheck` | `tsc --noEmit` |
| Lint | `node scripts/pnpm.mjs run lint` | `eslint .` |
| Unit / contract tests | `node scripts/pnpm.mjs run test` | `node --test "app/**/*.test.mjs" "components/**/*.test.mjs"` |
| Deploy dry-run | `node scripts/pnpm.mjs run deploy:dry-run` | Verifies `.next/BUILD_ID` and checks `.next/static` for leaked server-only var names |
| E2E browser smoke | `node scripts/pnpm.mjs run test:e2e` | Runs `playwright test` against `e2e/smoke.spec.ts` |

---

## 5. Content & UI Authoring Workflow

1. **Insights Articles**: Add/update entries in [app/insights/data.ts](../../app/insights/data.ts). Remember `/insights/[slug]` executes `permanentRedirect(article.href)` to the canonical Medium URL.
2. **Navigation Links**: Update shared anchors and routes in [lib/site-links.ts](../../lib/site-links.ts) rather than hardcoding links across components.
3. **Design Governance**: Follow layout rhythm and typography roles in [lib/design-governance.ts](../../lib/design-governance.ts) and [docs/design-governance.md](../design-governance.md). CSS tokens live in [app/globals.css](../../app/globals.css).
4. **Clinical Claims**: Any change to statistical efficacy claims, Sentrapedia entries, or simulated clinical datasets (`SentraSim`, `Audrey`, `ClinicalTrajectory`, `ClinicalPrognosis`) requires Chief (`dr. Ferdi Iskandar`) review before publication.
