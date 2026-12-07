# Governance & Authority Boundaries — Sentraverse

> Operational governance, SAFRS applicability, risk tiers, protected paths, and human-authority boundaries for `projects/healthcare/sentrahai`.

---

## 1. Repository Context & Contract Boundaries

- **Dual Operating Mode**:
  - Within the enclosing Sentra monorepo (`projects/healthcare/sentrahai`), root SAFRS v1.1 governance, `.safrs/policy.json`, domain healthcare rules (`projects/healthcare/AGENTS.md`), and [AGENTS.md](../../AGENTS.md) apply.
  - As a standalone capsule/repository, [package.json](../../package.json), [pnpm-workspace.yaml](../../pnpm-workspace.yaml), [pnpm-lock.yaml](../../pnpm-lock.yaml), and [project.contract.json](../../project.contract.json) keep all runtime, build, lint, typecheck, and test lifecycles self-contained with zero parent-monorepo dependencies.
- **Directory vs Contract ID Note**: [project.contract.json](../../project.contract.json) declares `"id": "healthcare/sentraverse"`, while the current folder path is `projects/healthcare/sentrahai`.
- **License Governance Note**: [LICENSE](../../LICENSE) specifies a **Proprietary Software License** (Sentra Healthcare Solutions), whereas [package.json](../../package.json) contains `"license": "ISC"`. Formal reconciliation awaits Chief decision.

---

## 2. Risk Classification & Protected Paths

Default capsule risk is **`R1`** ([AGENTS.md](../../AGENTS.md), [project.contract.json](../../project.contract.json)), escalating as follows:

| Tier | Scope / Trigger | Approval Authority |
|---|---|---|
| `R0` (Read-only) | Code inspection, read-only SRDS audits, status checks | Autonomous |
| `R1` (Scoped reversible local) | UI copy updates (non-clinical), styling, local docs, tests | Autonomous within capsule scope; requires gate verification |
| `R2` (Boundary changes) | Dependency changes (`package.json`, `pnpm-lock.yaml`), [next.config.mjs](../../next.config.mjs) security headers/rewrites, `app/api/*` handlers, CI workflows (`.github/workflows/*`), `project.contract.json`, design-governance token schema | Explicit code/security review required |
| `R3` (High-impact / clinical / production) | Quantitative clinical claims, clinical protocols/demos, credentials/secrets, `git push`, merging to `main`, production deployment, external system writes | **Mandatory prior explicit Chief (`dr. Ferdi Iskandar`) approval** |

---

## 3. Human Authority vs Agent Execution

- **Operating Principle**: Human-Governed, Agent-Executed, Machine-Enforced.
- **Terminal Authority**: Chief (`dr. Ferdi Iskandar`) owns all merge approvals, public repository pushes, clinical claims, license/governance changes, and production releases.
- **Design Governance**: Visual/layout changes must comply with [docs/design-governance.md](../design-governance.md) and [lib/design-governance.ts](../../lib/design-governance.ts).

---

## 4. Pre-Push AI Folder Exclusion Policy

- [.gitignore](../../.gitignore) explicitly excludes local AI tooling and governance state directories (`.agents/`, `.agent/`, `.claude/`, `.codex/`, `.gemini/`, `.cursor/`, `.qoder/`, `.superpowers/`, `docs/superpowers/`, `CLAUDE.md`, `GEMINI.md`, etc.) so internal agent orchestration files are not pushed to the public product repository.
- Root [AGENTS.md](../../AGENTS.md) remains tracked intentionally as the canonical agent router and SRDS Level 2 baseline requirement.
