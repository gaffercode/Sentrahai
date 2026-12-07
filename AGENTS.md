# Sentraverse — Capsule & Repository Router

## Operator & Jev

- Address the human owner as **Gaffer** (or **Doc**); chat in Bahasa Indonesia mixed with English (~70:30).
- Inside the Sentra monorepo, the root `AGENTS.md` also applies and wins on conflict.
- Jev: if the `jev_route` tool is available, call it before the first web search, spawning a subagent, retrying a failed approach, any approval-needing action, or choosing between materially different routes, and state `Jev: <action> (<reason>)`. If it is not available, continue normally. Jev is never a build, test, or runtime dependency.

## Inheritance

This file is sufficient capsule-local guidance after extraction. When nested in a governed
repository, its contribution rules may add review or security requirements; those requirements
must not become lifecycle or standalone-verification dependencies.

## Objective and ownership

- Project: Sentraverse (domain: `healthcare`, working directory: `projects/healthcare/sentrahai`)
- Objective: Public Sentra marketing website, 144-disease primary-care reference (`/sentrapedia`), and platform hub for `sentrahai.com`.
- Human owner: Gaffer (`dr. Ferdi Iskandar`)
- Default risk: `R1`. Breaking public routes, modifying OWASP headers or `/dashboard` and `/asisten-medis` rewrites in `next.config.mjs`, changing `app/api/*`, or altering clinical claims requires review / Chief approval (see `docs/governance/BOUNDARIES.md`).

## Standalone contract

This capsule owns its runtime: its own pnpm workspace (`pnpm-workspace.yaml`), lockfile (`pnpm-lock.yaml`),
scripts, and build configuration. It never depends on an enclosing workspace, catalog,
lockfile, configuration, script, tool, package, or another capsule. External services are
declared in `project.contract.json` by environment-variable name only.

Note: Local AI governance folders (`.agents/`, `.claude/`, `.codex/`, `.gemini/`, etc.) are excluded from Git pushes via `.gitignore`; `AGENTS.md` remains tracked as the canonical agent router.

## Required context

If working locally with `.agents/` present, check `.agents/HANDOFF.md` and `.agents/CONTEXT.md` first. Then read the SRDS-FULL v1.2 documentation pack:

1. [`README.md`](./README.md) — Product overview and navigation
2. [`docs/README.md`](./docs/README.md) — Complete documentation index
3. [`docs/architecture/ARCHITECTURE.md`](./docs/architecture/ARCHITECTURE.md) — System topology, routes, and trust boundaries
4. [`docs/data/DATA.md`](./docs/data/DATA.md) — Zero-DB static TypeScript models and synthetic data rules
5. [`docs/engineering/TESTING.md`](./docs/engineering/TESTING.md) and [`docs/engineering/VERIFICATION.md`](./docs/engineering/VERIFICATION.md) — Test suites and verification ledger
6. [`docs/governance/BOUNDARIES.md`](./docs/governance/BOUNDARIES.md) — Risk tiers (`R0`–`R3`), protected paths, and Chief authority

## Commands

All commands run from this capsule root as argv (`program` plus `args`); see
[`project.contract.json`](./project.contract.json).

- `install`: `node scripts/pnpm.mjs install --frozen-lockfile` (use `CI=true` if `node_modules` came from a renamed directory)
- `lint`: `node scripts/pnpm.mjs run lint`
- `typecheck`: `node scripts/pnpm.mjs run typecheck`
- `test`: `node scripts/pnpm.mjs run test` (every `*.test.mjs` under `app/` and `components/`)
- `build`: `node scripts/pnpm.mjs run build`
- `run`: `node scripts/pnpm.mjs run start` (serves on `127.0.0.1:4340`)
- `deployDryRun`: `node scripts/pnpm.mjs run deploy:dry-run`
- Browser end-to-end smoke (needs Playwright browsers installed): `node scripts/pnpm.mjs run test:e2e`

## Prohibited actions

- Never expose secrets, `GEMINI_API_KEY`, or patient data; this is a public site with zero PHI persistence.
- Do not use production credentials or real patient data in tests or demos.
- Do not modify clinical claims, `next.config.mjs` headers/rewrites, or push/deploy without explicit Chief approval.
- Do not modify other capsules or shared packages without recording scope expansion.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
