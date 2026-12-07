# Deployment & Release — Sentraverse

> Build artifacts, CI/CD pipelines, hosting configuration evidence, promotion gates, and rollback boundaries for `projects/healthcare/sentrahai`.

---

## 1. Build Artifact & Entrypoint

- **Builder**: `node scripts/pnpm.mjs run build` executes `next build --webpack` (Next.js `16.3.6`).
- **Primary artifact**: `.next/` directory with `.next/BUILD_ID` (verified by [project.contract.json](../../project.contract.json) and [scripts/deploy-dry-run.mjs](../../scripts/deploy-dry-run.mjs)).
- **Production server command**: `node scripts/pnpm.mjs run start` (`next start --hostname 127.0.0.1 --port 4340`).

---

## 2. CI/CD Workflows (`.github/workflows/`)

| Workflow | File | Triggers | Jobs & Commands |
|---|---|---|---|
| CI — Lint & Build | [.github/workflows/ci.yml](../../.github/workflows/ci.yml) | Push (`main`, `master`, `claude/**`, `feature/**`); PR (`main`, `master`) | `lint` (`pnpm lint`), `test` (`pnpm test`), `build` (`needs: [lint, test]`, `pnpm build`) on `ubuntu-latest`, Node `24`, `pnpm@11.21.0` |
| Security — Dependency Audit | [.github/workflows/security.yml](../../.github/workflows/security.yml) | Push/PR (`main`, `master`), weekly Monday `08:00 UTC` | `audit` (`pnpm audit --prod --audit-level high`), `license-check` (blocks `GPL-3.0` / `AGPL` in production deps) |

---

## 3. Hosting Configuration Evidence & Ambiguity

Repository files contain mixed hosting signals and **no** declarative platform manifest (`vercel.json`, `railway.toml`, or `Dockerfile`):

| Signal | File | Evidence |
|---|---|---|
| Vercel | [.github/workflows/ci.yml](../../.github/workflows/ci.yml), [app/layout.tsx](../../app/layout.tsx) | `ci.yml` header comment states `Deploy ditangani Vercel.`; `app/layout.tsx` mounts `@vercel/speed-insights/next` (`<SpeedInsights />`). |
| Railway | [next.config.mjs](../../next.config.mjs) | Line 32 comment states `SENTRA_DASHBOARD_URL must be set in Railway env`. |
| Reverse Proxy Edge Requirement | [next.config.mjs](../../next.config.mjs) | Next.js `rewrites()` forwards HTTP requests to `/asisten-medis/*` and `/dashboard/*`, but WebSocket upgrades (`Socket.IO`) require edge/Nginx/platform proxy support outside Next.js. |

**Live Hosting Status: UNVERIFIED.** Active deployment platform, DNS records for `sentrahai.com`, environment variable values, and production logs cannot be inspected or verified from this repository.

---

## 4. Promotion Gate & Release Checklist

1. **Local static & build gates**: `build`, `typecheck`, `lint`, `test`, and `deploy:dry-run` exit `0`.
2. **Optional E2E smoke**: `node scripts/pnpm.mjs run test:e2e` passes against local build.
3. **Human clinical & governance review**: Chief (`dr. Ferdi Iskandar`) approves any clinical copy, rewrite changes (`next.config.mjs`), `main` merges, and production deployments.
4. **Rollback**: Executed via the active hosting platform's deployment history (e.g., Vercel/Railway redeploy of prior build) or `git revert` on `main` under Chief authorization.
