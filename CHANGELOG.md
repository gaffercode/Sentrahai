# Changelog — Sentraverse (`@the-abyss/sentraverse`)

All notable changes to this project are documented in this file.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
Versioning: [Semantic Versioning](https://semver.org/spec/v2.0.0.html)

---

## [Unreleased]

### Documentation & Repository Hygiene (2026-12-07)

- **Pre-push cleanup**: Removed stale regenerated build/test caches (`.next/`, `test-results/`, `tsconfig.tsbuildinfo`, `next-env.d.ts`), unreferenced binary `public/images/sentraverse.png`, obsolete Node 22 `npm ci` script `scripts/setup.sh`, historical `docs/superpowers/`, and 8 superseded flat documentation stubs after consolidating verified facts.
- **`.gitignore` hardening**: Excluded all local AI agent/governance folders and files (`.agents/`, `.agent/`, `.claude/`, `.codex/`, `.gemini/`, `.cursor/`, `.qoder/`, `.superpowers/`, `CLAUDE.md`, `GEMINI.md`, `AGENTS.override.md`, etc.) plus `.env*` secrets while preserving `AGENTS.md` tracking.
- **SRDS-FULL v1.2 documentation pack**: Authored and verified all 19 distinct deliverables plus [docs/documentation.manifest.json](./docs/documentation.manifest.json) and updated [README.md](./README.md), [AGENTS.md](./AGENTS.md), [CONTRIBUTING.md](./CONTRIBUTING.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [SECURITY.md](./SECURITY.md), and [ROADMAP.md](./ROADMAP.md) against live source code (`Next.js 16.3.6`, 16 landing components, 4 `app/api/*` handlers, 5 Medium insights, 144 SKDI 4A conditions).
- **Verified gates**: `pnpm install --frozen-lockfile`, `build`, `typecheck`, `lint` (0 errors, 2 pre-existing warnings), `test` (2/2), and `deploy:dry-run` passed on 2026-12-07; recorded in [docs/engineering/VERIFICATION.md](./docs/engineering/VERIFICATION.md).

### Historical Audit Notes (2026-04-18 to 2026-10-09)

- **2026-10-09 (Neural split)**: Moved the 3D/canvas neural journey (`components/neural/*`, `public/legacy-film/*`) to sibling capsule `projects/healthcare/sentraverse-neural` and restored the multi-section landing page, `SmoothScrollProvider`, and `e2e/smoke.spec.ts`.
- **2026-04-18 (Docs-truth audit)**: Reconciled earlier architecture and changelog references (prior `docs/specs/aadi-v2/` and `docs/guides/implementation-plans/` archives are no longer present in this repository).
- **Removed unused media**: `public/sentra.mp4` and `public/logo-melinda.svg` removed in prior cleanup.

---

## [1.0.0] — 2026-03-16

### Added

- Initial Sentraverse App Router release featuring `/`, `/story`, `/insights`, `/insights/[slug]`, `/privacy`, `/terms`, `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`, JSON-LD structured data, and OWASP security headers in [next.config.mjs](./next.config.mjs).
- Subsequent platform expansion added `/sentrapedia` (144 SKDI 4A conditions), `/ekosistem`, `/sentrawiki`, and `app/api/*` route handlers (`medical-knowledge`, `sentra-assist`, `melinda/chat`, `melinda/ocr`).

---

_Architected and built by dr. Ferdi Iskandar (the Gaffer) — Sentra Healthcare Solutions_
