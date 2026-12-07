# Troubleshooting Guide — Sentraverse

> Verified failure signatures, diagnostics, and recovery steps grounded in repository scripts and configuration.

---

## 1. Package Manager & Install Failures

### `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`

- **Symptom**: Running `node scripts/pnpm.mjs ...` fails immediately with `Aborted removal of modules directory due to no TTY`.
- **Cause**: The directory was moved or renamed (e.g., `sentraverse` to `sentrahai`), causing `node_modules/.modules.yaml` metadata mismatch in a non-interactive terminal.
- **Fix**:
  ```powershell
  $env:CI = 'true'; node scripts/pnpm.mjs install --frozen-lockfile
  ```
- **Verify**: Subsequent `node scripts/pnpm.mjs run typecheck` succeeds with exit code `0`.

---

## 2. Build, Typecheck & Dry-Run Failures

### `deploy:dry-run` fails with `FAIL .next/BUILD_ID tidak ada`

- **Cause**: `.next/` has not been built or was cleaned.
- **Fix**: Run `node scripts/pnpm.mjs run build` before `node scripts/pnpm.mjs run deploy:dry-run`.

### `deploy:dry-run` fails with `GEMINI_API_KEY in ...` or `SENTRA_DASHBOARD_URL in ...`

- **Cause**: A client component (`"use client"`) or shared bundle referenced a server-only environment variable name.
- **Fix**: Keep `GEMINI_API_KEY` and `SENTRA_DASHBOARD_URL` strictly inside server-only `app/api/*` routes or `next.config.mjs`. Rebuild and re-run `deploy:dry-run`.

### `dev:turbo` fails or behaves inconsistently with GSAP/Tailwind v4

- **Cause**: Turbopack is opt-in only (`dev:turbo`); canonical scripts (`dev` and `build`) use `--webpack` and `experimental.useLightningcss: false` in [next.config.mjs](../../next.config.mjs).
- **Fix**: Use `node scripts/pnpm.mjs run dev` instead of `dev:turbo`.

---

## 3. Runtime & API Route Signatures

### `POST /api/medical-knowledge` returns HTTP `503` (`medical_knowledge_disabled`)

- **Expected behavior**: [app/api/medical-knowledge/route.ts](../../app/api/medical-knowledge/route.ts) intentionally returns `503` with `status: 'DISABLED'` during Google exit. Do not treat this as an outage.

### `POST /api/sentra-assist` returns HTTP `500` (`API key not configured`)

- **Cause**: `GEMINI_API_KEY` is not set in the runtime environment.
- **Fix**: Supply `GEMINI_API_KEY` only in a trusted environment after ensuring rate-limiting/access controls are in place (see [SECURITY.md](../security/SECURITY.md)).

### `/api/agent-query` returns HTTP `404`

- **Cause**: The Open Clinical API modal in [app/sentrapedia/page.tsx](../../app/sentrapedia/page.tsx) displays illustrative code snippets referencing `/api/agent-query`, which is not implemented under `app/api/`.
- **Escalation**: Confirm with Chief whether `/api/agent-query` should be implemented or modal copy updated.

### Port `4340` or `3000` already in use

- **Cause**: An earlier `next start` (`4340`) or `next dev` (`3000`) process is still running.
- **Fix**: Terminate the stale Node process or override Playwright's port (`$env:PORT = '3001'; node scripts/pnpm.mjs run test:e2e`).

---

## 4. UI, Scroll & SEO Issues

### Page reloads mid-scroll into the wrong GSAP pinned section

- **Diagnostic**: Check `<head>` in [app/layout.tsx](../../app/layout.tsx) for `SCROLL_RESET_SCRIPT`, which enforces `history.scrollRestoration = 'manual'` when no `#hash` is present.
- **Note**: `useSmoothScroll()` ([lib/use-smooth-scroll.ts](../../lib/use-smooth-scroll.ts)) disables desktop wheel lerp automatically on touch devices.

### External image fails to load in `next/image`

- **Cause**: Hostname is not listed in `images.remotePatterns` in [next.config.mjs](../../next.config.mjs).
- **Allowed hosts**: `framerusercontent.com`, `images.unsplash.com`, `cdn-images-1.medium.com`.

### Google / TikTok verification files return `404`

- **Cause**: [app/google22238cc24e0d1002.html](../../app/google22238cc24e0d1002.html) and [app/privacy/tiktokDlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk.txt](../../app/privacy/tiktokDlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk.txt) sit under `app/` rather than `public/`. In Next.js App Router, static files must live in `public/` to be served verbatim. Escalate to Chief before relocating them.
