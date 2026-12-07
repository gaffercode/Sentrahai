# Operations Runbook — Sentraverse

> Operational start/stop, upstream dependencies, pre-push hygiene, incident triage, and escalation ownership for `projects/healthcare/sentrahai`.

---

## 1. Service Ownership & Escalation

| Role | Owner | Scope |
|---|---|---|
| Product Owner, Clinical Steward & Release Approver | Chief (`dr. Ferdi Iskandar`) | Production push/deploy approval, clinical claim verification, incident authority (`drferdiiskandar@sentrahai.com`) |
| Technical Operator / Maintainer | Assigned capsule engineer / agent | Local builds, dependency updates, lint/typecheck/test verification, cache hygiene |

---

## 2. Starting & Stopping the Application

### Local Production Preview

```bash
# 1. Install locked dependencies
node scripts/pnpm.mjs install --frozen-lockfile

# 2. Build production bundle (.next/BUILD_ID)
node scripts/pnpm.mjs run build

# 3. Verify no server-only env names leak into client bundle
node scripts/pnpm.mjs run deploy:dry-run

# 4. Start production server on 127.0.0.1:4340
node scripts/pnpm.mjs run start
```

Stop the local server with `Ctrl+C` (or terminate the `node` process holding port `4340`).

### Development Server

```bash
node scripts/pnpm.mjs run dev
# Serves http://localhost:3000 using webpack
```

---

## 3. Runtime Dependencies & Graceful Degradation

| Dependency | Env Var / Config | Impact When Absent / Unavailable |
|---|---|---|
| Assistverse proxy | `SENTRA_ASSISTVERSE_URL` | Defaults to `https://site-assist-seven.vercel.app` in [next.config.mjs](../../next.config.mjs). If upstream is down, `/asisten-medis/*` returns upstream error/502. |
| Sentra Dashboard proxy | `SENTRA_DASHBOARD_URL` | Optional; if unset, `/dashboard` and `/dashboard/*` rewrites are skipped (`next.config.mjs`). |
| Gemini API | `GEMINI_API_KEY` | Optional; `POST /api/sentra-assist` returns `500 {"error":"API key not configured"}` when unset. Core public pages remain unaffected. |
| Google Medical Knowledge | N/A | `POST /api/medical-knowledge` intentionally returns `503 DISABLED` during Google exit. |
| External Image CDNs | `next.config.mjs` `remotePatterns` | `framerusercontent.com`, `images.unsplash.com`, `cdn-images-1.medium.com` must be reachable from visitor browsers for remote editorial images. |

---

## 4. Pre-Push & Cache Maintenance Workflow

Before pushing changes to Git:

1. Verify `git status` confirms `.next/`, `node_modules/`, `.agents/`, `tsconfig.tsbuildinfo`, `next-env.d.ts`, `test-results/`, and `.env*` (except `.env.example`) are ignored by [.gitignore](../../.gitignore).
2. Run software quality gates (`build`, `typecheck`, `lint`, `test`, `deploy:dry-run`).
3. Run SRDS documentation gates (`srds_audit.py`, `srds_level2.py`, `srds_full.py`) if documentation changed.
4. Obtain explicit Chief approval before `git push`, merging to `main`, or triggering any production deployment.

---

## 5. Incident Triage & Rollback

- **Broken Rewrite (`/dashboard` or `/asisten-medis`)**: Verify `SENTRA_DASHBOARD_URL` / `SENTRA_ASSISTVERSE_URL` values on the host and test upstream availability directly. Note WebSocket/Socket.IO traffic cannot rely solely on Next.js `rewrites()`.
- **Unexpected `/api/sentra-assist` Cost or Abuse**: Immediately unset or rotate `GEMINI_API_KEY` in the hosting environment (the route currently has no auth or rate limit).
- **Rollback**: Revert to the previous healthy commit/deployment on the hosting platform (Vercel/Railway deployment rollback requires Chief authorization).
