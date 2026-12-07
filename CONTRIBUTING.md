# Contributing Guide — Sentraverse (`@the-abyss/sentraverse`)

_Architected and built by dr. Ferdi Iskandar (the Gaffer) — Sentra Healthcare Solutions_

---

## 1. Prerequisites

| Tool | Required Version | Notes |
|---|---|---|
| Node.js | `>=24 <25` (Node 24 LTS) | Declared in [package.json](./package.json) and [.github/workflows/ci.yml](./.github/workflows/ci.yml) |
| pnpm | `11.21.0` | Wrapped via `node scripts/pnpm.mjs` for Windows/POSIX portability |
| Git | `2.40+` | — |

---

## 2. Local Setup & Verification

```bash
# 1. Install dependencies strictly from lockfile
node scripts/pnpm.mjs install --frozen-lockfile

# 2. Start local development server (webpack, http://localhost:3000)
node scripts/pnpm.mjs run dev

# 3. Run full quality gates before opening a PR
node scripts/pnpm.mjs run typecheck
node scripts/pnpm.mjs run lint
node scripts/pnpm.mjs run test
node scripts/pnpm.mjs run build
node scripts/pnpm.mjs run deploy:dry-run
```

Optional Playwright E2E smoke suite (local only; requires Playwright Chromium installed):

```bash
node scripts/pnpm.mjs run test:e2e
```

For environment variables and non-interactive install troubleshooting, see [docs/engineering/DEVELOPMENT.md](./docs/engineering/DEVELOPMENT.md).

---

## 3. Repository Layout

- `app/` — Next.js App Router pages (`/`, `/story`, `/insights`, `/sentrapedia`, `/ekosistem`, `/sentrawiki`, `/privacy`, `/terms`), SEO metadata routes (`sitemap.ts`, `robots.ts`, `opengraph-image.tsx`), and 4 `app/api/*` handlers.
- `components/` — 16 landing section components, `ClinicalSuite` tabs (`Audrey`, `ClinicalTrajectory`, `ClinicalPrognosis`), `SentraSim`, `sentrapedia/`, `sentrawiki/`, `ekosistem/`, and `ui/` primitives.
- `lib/` — `design-governance.ts`, `site-links.ts`, `use-smooth-scroll.ts`, and `utils.ts`.
- `docs/` — SRDS-FULL v1.2 structured documentation pack and `documentation.manifest.json`.
- `e2e/` — Playwright smoke suite (`smoke.spec.ts`).
- `public/` — Brand imagery, media, partner SVGs, and `llms.txt`.
- `scripts/` — `pnpm.mjs` cross-platform wrapper and `deploy-dry-run.mjs` bundle leak check.

---

## 4. Coding & Design Standards

- **Strict TypeScript**: `strict: true` in [tsconfig.json](./tsconfig.json); avoid `any` and `@ts-ignore`.
- **Design Governance**: Follow layout rhythm, typography roles, and CSS token boundaries documented in [docs/design-governance.md](./docs/design-governance.md) and [lib/design-governance.ts](./lib/design-governance.ts).
- **External URLs & Secrets**: Never put server-only environment variables (`GEMINI_API_KEY`, `SENTRA_DASHBOARD_URL`) in client components. External Pilot Login links must pass `getPilotLoginHref()` allowlist validation.
- **No AI Folders in Git**: Keep local AI tooling directories excluded via [.gitignore](./.gitignore); only `AGENTS.md` is tracked.

---

## 5. Clinical Content & Approval Policy

All clinical claims, disease reference updates (`/sentrapedia`), and synthetic clinical scenarios (`SentraSim`, `Audrey`, `ClinicalTrajectory`, `ClinicalPrognosis`) require explicit review and sign-off from Chief (`dr. Ferdi Iskandar`) before merge. Demo datasets must never derive from real patient records.

---

## 6. Commit & Pull Request Workflow

1. Branch from `main` (never commit directly to `main` or push without Chief approval).
2. Follow conventional commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`).
3. Complete the repository's `.github/PULL_REQUEST_TEMPLATE.md` and use `.github/ISSUE_TEMPLATE/` for bugs or feature requests.
4. Ensure `typecheck`, `lint`, `test`, `build`, and `deploy:dry-run` pass cleanly.
5. For security vulnerabilities, **do not** open a public issue; report privately per [SECURITY.md](./SECURITY.md).
