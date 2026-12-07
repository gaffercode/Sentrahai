# Verification Evidence — Sentraverse

> Ledger of directly executed verification commands, exact exit codes, warnings, and explicit `NOT RUN` boundaries. Machine documentation checks (`srds_audit.py`, `srds_level2.py`, `srds_full.py`) establish structural readiness (`READY_FOR_REVIEW`), never semantic or clinical certification.

---

## 1. Executed Software Verification Gates (2026-12-07)

All commands executed inside `D:\DEV\monorepo\projects\healthcare\sentrahai` with Node `24` and `pnpm@11.21.0` after stale cache cleanup (`.next/`, `test-results/`, `tsconfig.tsbuildinfo`, `next-env.d.ts`).

| Gate | Command | Result | Exit Code | Elapsed | Observed Output / Notes |
|---|---|---|---|---|---|
| Frozen install | `$env:CI = 'true'; node scripts/pnpm.mjs install --frozen-lockfile` | **PASS** | `0` | `44.95s` | 462 lockfile entries verified; 387 packages installed with `pnpm v11.21.0` |
| Production build | `node scripts/pnpm.mjs run build` | **PASS** | `0` | `21.66s` | `next build --webpack` (Next.js `16.3.6`); compiled `7.6s`, TypeScript `3.8s`, 22/22 static/SSG pages generated in `941ms`; warnings: experimental `useLightningcss: false` and Edge Runtime deprecation on `/api/sentra-assist` |
| TypeScript | `node scripts/pnpm.mjs run typecheck` | **PASS** | `0` | `4.24s` | `tsc --noEmit` completed with 0 errors |
| ESLint | `node scripts/pnpm.mjs run lint` | **PASS** | `0` | `9.56s` | `eslint .` exited 0 with 0 errors and 2 pre-existing `@next/next/no-img-element` warnings in `app/insights/page.tsx` (lines 122, 218) |
| Unit / contract tests | `node scripts/pnpm.mjs run test` | **PASS** | `0` | `2.49s` | `node --test`: 2/2 tests passed (`1883.26ms`), 0 failed, 0 skipped |
| Deploy dry-run | `node scripts/deploy-dry-run.mjs` (via `deploy:dry-run`) | **PASS** | `0` | `0.59s` | `Deploy dry-run passed: production artifact present, no server-only names in client bundle.` |

---

## 2. Not Run / Unverified Boundaries

| Check | Status | Reason / Scope |
|---|---|---|
| Playwright E2E (`node scripts/pnpm.mjs run test:e2e`) | **NOT RUN** | Not executed in this documentation & cleanup pass (no live dev/prod server smoke run) |
| Monorepo extraction (`pnpm project:verify healthcare/sentrahai`) | **NOT RUN** | Not executed from enclosing monorepo root in this pass |
| Live production hosting (`sentrahai.com`, `/dashboard`, `/asisten-medis`) | **NOT RUN** | External production infrastructure, DNS, TLS, and upstream rewrite origins are outside local workspace verification |

---

## 3. Documentation Verification Gates (SRDS-FULL v1.2)

| Gate | Command | Status | Outcome |
|---|---|---|---|
| SRDS Hygiene Audit | `python D:/DEV/monorepo/.agents/skills/sentra-repository-documentation/scripts/srds_audit.py --repo . --scope . --kind custom --format text --strict` | **PASS** (exit `0`) | `PASS_HYGIENE_ONLY` (`36` Markdown files checked, `0` errors, `0` warnings) |
| SRDS Level 2 Coverage | `python D:/DEV/monorepo/.agents/skills/sentra-repository-documentation/scripts/srds_level2.py --repo . --scope . --kind standalone --format text --strict` | **PASS** (exit `0`) | `READY_FOR_REVIEW` (`documented=15`, `n/a=0`, `errors=0`) |
| SRDS Full v1.2 Inventory | `python D:/DEV/monorepo/.agents/skills/sentra-repository-documentation/scripts/srds_full.py --repo . --scope . --kind standalone --format text --strict` | **PASS** (exit `0`) | `READY_FOR_REVIEW` (`19/12` distinct mandatory docs, `errors=0`) |
| Skill Unit Tests | `python -m unittest discover -s D:/DEV/monorepo/.agents/skills/sentra-repository-documentation/tests -v` | **PASS** (exit `0`) | `28` tests passed (`0.279s`) |

---

## 4. Acceptance Boundaries

- Passing `build`, `typecheck`, `lint`, `test`, and `deploy:dry-run` proves local buildability and static hygiene only.
- Passing `srds_full.py` produces `READY_FOR_REVIEW` only; `DOCUMENTATION_COMPLETE` requires independent human semantic review by Chief (`dr. Ferdi Iskandar`) or a designated reviewer.
- Passing these gates does **not** certify clinical safety, regulatory compliance, or live production uptime.
