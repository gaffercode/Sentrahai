# Roadmap — Sentraverse (`@the-abyss/sentraverse`)

_Architected and built by dr. Ferdi Iskandar (the Gaffer) — Sentra Healthcare Solutions_

> Status reconciled against repository code on 2026-12-07.

---

## Completed Since v1.0.0

- [x] Playwright E2E smoke suite scaffolded ([e2e/smoke.spec.ts](./e2e/smoke.spec.ts), [playwright.config.ts](./playwright.config.ts))
- [x] `ClinicalPrognosis` integrated inside tabbed `ClinicalSuite` ([components/ClinicalSuite.tsx](./components/ClinicalSuite.tsx))
- [x] 5 Medium/Substack essays published in [app/insights/data.ts](./app/insights/data.ts)
- [x] Per-route Open Graph metadata added for `/story` ([app/story/opengraph-image.tsx](./app/story/opengraph-image.tsx)) and `/insights`
- [x] Standalone `pnpm@11.21.0` contract, `deploy:dry-run`, and CI workflows ([.github/workflows/ci.yml](./.github/workflows/ci.yml), [.github/workflows/security.yml](./.github/workflows/security.yml))
- [x] 3D/canvas neural journey extracted to sibling capsule `sentraverse-neural`

---

## Open Engineering & Governance Backlog

### Security & API Hardening
- [ ] Add authentication, input schema validation, rate limiting, and error sanitization to `POST /api/sentra-assist`, or switch runtime from deprecated `edge` to `nodejs`
- [ ] Decide with Chief whether `/api/agent-query` referenced in `/sentrapedia` modal should be implemented or replaced with existing routes
- [ ] Migrate CSP in [next.config.mjs](./next.config.mjs) toward nonce-based `script-src` to remove `'unsafe-inline'` and `'unsafe-eval'`
- [ ] Reconcile [package.json](./package.json) `"license": "ISC"` with Proprietary [LICENSE](./LICENSE)
- [ ] Reconcile [.env.example](./.env.example) to reflect `GEMINI_API_KEY`, `SENTRA_DASHBOARD_URL`, and `SENTRA_ASSISTVERSE_URL`

### SEO, Discovery & Verification
- [ ] Relocate `app/google22238cc24e0d1002.html` and `app/privacy/tiktokDlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk.txt` into `public/` if HTTP serving is required
- [ ] Evaluate adding `/dashboard` disallow rule to [app/robots.ts](./app/robots.ts)
- [ ] Expand `e2e/smoke.spec.ts` to cover `/sentrapedia`, `/ekosistem`, `/sentrawiki`, and `SentraSim` interactions

### Performance & Observability
- [ ] Wire `@next/bundle-analyzer` (already in `devDependencies`) into a documented script
- [ ] Evaluate `next/dynamic` lazy-loading for heavy client sections (`SentraSim`, `ScrollGallery`)
- [ ] Add structured server logging or `/api/health` endpoint if hosting telemetry expands
