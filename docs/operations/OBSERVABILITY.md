# Observability — Sentraverse

> Exact inventory of telemetry, logging, and tracing present in `projects/healthcare/sentrahai`, plus explicit visibility gaps.

---

## 1. Present Telemetry & Diagnostics

| Mechanism | Source | Behavior |
|---|---|---|
| Vercel Speed Insights | [app/layout.tsx](../../app/layout.tsx) (`@vercel/speed-insights/next` `<SpeedInsights />`) | Injects client-side Core Web Vitals reporting component into `RootLayout`. |
| Console logging in mock OCR route | [app/api/melinda/ocr/route.ts](../../app/api/melinda/ocr/route.ts) | Executes `console.log(\`[Melinda API] Memproses KTP: ${imageUrl}\`)` on `POST`. |
| Playwright failure traces | [playwright.config.ts](../../playwright.config.ts) | Captures execution trace on first retry (`trace: 'on-first-retry'`) during local E2E runs. |
| Bundle analyzer (dev-only) | [package.json](../../package.json) (`@next/bundle-analyzer` `16.1.7`) | Listed in `devDependencies`, **not** wired into [next.config.mjs](../../next.config.mjs) or `package.json` scripts. |

---

## 2. Explicit Observability Gaps

The repository contains **no**:

- Dedicated health-check endpoint (`/api/health` does not exist; `project.contract.json` smoke check hits `/` expecting HTTP `200`).
- Sentry SDK or error-tracking client (despite `SENTRY_DSN` appearing as a legacy placeholder in [.env.example](../../.env.example)).
- OpenTelemetry instrumentation or custom metrics exporter.
- Structured JSON server logger or correlation/request IDs across `app/api/*`.
- Alerting rules, SLO monitors, or dashboard configurations in the repository.

---

## 3. Hosting Visibility Limits

Server HTTP access logs, edge error logs, and Vercel Speed Insights dashboards reside on the external hosting provider (`Vercel` or `Railway`) and are **UNVERIFIED** from this local workspace. Only Chief / authorized hosting administrators can inspect production telemetry and retention settings.
