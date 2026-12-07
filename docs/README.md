# Sentraverse Documentation Index (SRDS-FULL v1.2)

Complete evidence-backed documentation index for `projects/healthcare/sentrahai` (`@the-abyss/sentraverse`, `sentrahai.com`). Machine-readable coverage manifest: [documentation.manifest.json](./documentation.manifest.json).

---

## Core & Governance

| Deliverable | Path | Scope |
|---|---|---|
| Product Identity | [README.md](../README.md) | Product-first Sentra v2.1 overview, topology, and build protocol |
| Agent Instructions | [AGENTS.md](../AGENTS.md) | Capsule/repository routing, commands, and SAFRS risk gates |
| Product Scope | [docs/product/PRODUCT_SCOPE.md](./product/PRODUCT_SCOPE.md) | Users, workflows, 8 routes, 4 API handlers, and non-scope |
| Governance Boundaries | [docs/governance/BOUNDARIES.md](./governance/BOUNDARIES.md) | Risk tiers (`R0`–`R3`), Chief authority, and AI-folder `.gitignore` boundary |

## Architecture & Decisions

| Deliverable | Path | Scope |
|---|---|---|
| System Architecture | [docs/architecture/ARCHITECTURE.md](./architecture/ARCHITECTURE.md) | Component & route topology, motion/scroll architecture, and proxy boundaries |
| Architecture Decisions | [docs/architecture/DECISIONS.md](./architecture/DECISIONS.md) | Decision inventory, trade-offs, and open architectural drift |
| Historical ADR-001 | [docs/adr-001-nextjs-app-router.md](./adr-001-nextjs-app-router.md) | Baseline App Router + React 19 ADR (2026-01-15) |
| Design Governance | [docs/design-governance.md](./design-governance.md) | Layout rhythm, typography roles, density tokens, and design checklist |

## Engineering & Verification

| Deliverable | Path | Scope |
|---|---|---|
| Developer Setup | [docs/engineering/DEVELOPMENT.md](./engineering/DEVELOPMENT.md) | Node 24 + `pnpm@11.21.0` setup, env vars, and content workflow |
| Testing Strategy | [docs/engineering/TESTING.md](./engineering/TESTING.md) | Lint, typecheck, `node:test`, `deploy:dry-run`, Playwright E2E, and gaps |
| Verification Evidence | [docs/engineering/VERIFICATION.md](./engineering/VERIFICATION.md) | Executed command ledger, exact exit codes, and `NOT RUN` boundaries |

## Security & Regulatory Safety

| Deliverable | Path | Scope |
|---|---|---|
| Security Boundaries | [docs/security/SECURITY.md](./security/SECURITY.md) | Zero-PHI boundary, OWASP headers, `/api/sentra-assist` risks, and disclosure |
| Regulatory & Clinical Safety | [docs/security/REGULATORY_SAFETY.md](./security/REGULATORY_SAFETY.md) | Non-medical-device boundary, CDSS framing, and Chief clinical sign-off |

## Operations, Integrations & Data

| Deliverable | Path | Scope |
|---|---|---|
| Operations Runbook | [docs/operations/RUNBOOK.md](./operations/RUNBOOK.md) | Start/stop, upstream proxy behavior, pre-push hygiene, and triage |
| Troubleshooting | [docs/operations/TROUBLESHOOTING.md](./operations/TROUBLESHOOTING.md) | Failure signatures, non-TTY `pnpm` recovery, and escalation |
| Deployment & Release | [docs/operations/DEPLOYMENT.md](./operations/DEPLOYMENT.md) | CI workflows, `.next/BUILD_ID`, hosting ambiguity, and rollback |
| Observability | [docs/operations/OBSERVABILITY.md](./operations/OBSERVABILITY.md) | SpeedInsights, mock OCR logging, and explicit telemetry gaps |
| API & Integrations | [docs/integrations/INTEGRATIONS.md](./integrations/INTEGRATIONS.md) | `app/api/*` handlers, `next.config.mjs` rewrites, and external CDNs |
| Data & Static Models | [docs/data/DATA.md](./data/DATA.md) | Zero-DB TypeScript data modules, `sessionStorage`, and synthetic scenarios |

## Collaboration & Release History

| Deliverable | Path | Scope |
|---|---|---|
| Contributing Guide | [CONTRIBUTING.md](../CONTRIBUTING.md) | Contribution workflow, commit conventions, and clinical approval policy |
| Changelog | [CHANGELOG.md](../CHANGELOG.md) | Release history and dated reconciliation log |

## SAFRS Capsule Compatibility Pointers

- [docs/architecture.md](./architecture.md) → [docs/architecture/ARCHITECTURE.md](./architecture/ARCHITECTURE.md)
- [docs/data.md](./data.md) → [docs/data/DATA.md](./data/DATA.md)
- [docs/testing.md](./testing.md) → [docs/engineering/TESTING.md](./engineering/TESTING.md)
