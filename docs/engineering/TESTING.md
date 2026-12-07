# Testing Strategy — Sentraverse

> Inventory of automated checks, test suites, fixtures, CI jobs, and coverage gaps verified against [package.json](../../package.json), [playwright.config.ts](../../playwright.config.ts), and [.github/workflows/ci.yml](../../.github/workflows/ci.yml).

---

## 1. Test & Quality Gate Taxonomy

| Layer | Command | Target Files | What It Verifies |
|---|---|---|---|
| Type checking | `node scripts/pnpm.mjs run typecheck` | `tsconfig.json` (`**/*.ts`, `**/*.tsx`, `.next/types/**/*.ts`) | Strict TypeScript compliance (`strict: true`) across routes, components, and helpers |
| Linting | `node scripts/pnpm.mjs run lint` | `eslint.config.mjs` (`eslint-config-next/core-web-vitals`) | React hook rules, Next.js core web vitals, import hygiene |
| Unit / contract tests | `node scripts/pnpm.mjs run test` | [app/api/medical-knowledge/route.test.mjs](../../app/api/medical-knowledge/route.test.mjs) | Exports `POST` on `/api/medical-knowledge`; runs targeted ESLint on `components/SentraSim.tsx` and `components/ui/text-scramble.tsx` |
| Production build | `node scripts/pnpm.mjs run build` | `next build --webpack` | Webpack compilation, TypeScript check, static/SSG generation of 22 routes |
| Deploy artifact check | `node scripts/pnpm.mjs run deploy:dry-run` | [scripts/deploy-dry-run.mjs](../../scripts/deploy-dry-run.mjs) | Confirms `.next/BUILD_ID` exists and neither `GEMINI_API_KEY` nor `SENTRA_DASHBOARD_URL` appears in `.next/static/*.js` |
| Browser E2E smoke | `node scripts/pnpm.mjs run test:e2e` | [e2e/smoke.spec.ts](../../e2e/smoke.spec.ts) | Chromium smoke checks: `/` main landmark, HTTP 200 on `/insights`, `/story`, `/privacy`, `/terms`, and waiting-list form controls in `#contact` |

---

## 2. CI Automation Mapping

[.github/workflows/ci.yml](../../.github/workflows/ci.yml) runs three jobs on `push` (`main`, `master`, `claude/**`, `feature/**`) and `pull_request` (`main`, `master`) using Node `24` and `pnpm@11.21.0`:

1. **`lint`**: `pnpm lint`
2. **`test`**: `pnpm test` (`node:test`)
3. **`build`** (`needs: [lint, test]`): `pnpm build`

Playwright E2E (`test:e2e`) is intentionally excluded from GitHub CI and kept local (per comments in [ci.yml](../../.github/workflows/ci.yml)).

---

## 3. Fixtures, Synthetic Data & Test Isolation

- **No real patient data**: All tests operate exclusively on static UI routes or synthetic clinical demo datasets (`SentraSim`, `ClinicalTrajectory`, `ClinicalPrognosis`).
- **Playwright server configuration**: [playwright.config.ts](../../playwright.config.ts) starts `pnpm dev` on `127.0.0.1:3000` (overridable via `PORT` or `PLAYWRIGHT_BASE_URL`) and reuses an existing server when `CI` is unset.
- **No external API calls in automated tests**: `node:test` performs filesystem and ESLint subprocess checks only; it does not call Gemini or upstream proxy origins.

---

## 4. Explicit Coverage Gaps

The following areas currently have **no automated test coverage** in this repository:

1. **API runtime behavior**: No behavioral HTTP tests for `POST /api/medical-knowledge` (`503` payload), `POST /api/sentra-assist` (validation, missing `GEMINI_API_KEY`, upstream errors), `POST /api/melinda/chat`, or `POST /api/melinda/ocr`.
2. **Secondary routes in E2E**: [e2e/smoke.spec.ts](../../e2e/smoke.spec.ts) does not visit `/sentrapedia`, `/ekosistem`, `/sentrawiki`, `/insights/[slug]`, `/sitemap.xml`, or `/robots.txt`.
3. **Interactive simulation & GSAP scroll tests**: No automated browser assertions verify `SentraSim` branch transitions, `ClinicalSuite` tab switching, `IntroMotionSplash` `sessionStorage` behavior, or GSAP ScrollTrigger pinning across viewports.
4. **Accessibility & visual regression**: No automated axe/a11y checks or screenshot diffs exist.
5. **Security header verification**: No automated test asserts HTTP response headers from [next.config.mjs](../../next.config.mjs).

---

## 5. Local Reproduction

```bash
# Run full static + unit + build + artifact verification
node scripts/pnpm.mjs run build
node scripts/pnpm.mjs run typecheck
node scripts/pnpm.mjs run lint
node scripts/pnpm.mjs run test
node scripts/pnpm.mjs run deploy:dry-run

# Optional local browser smoke (requires Playwright Chromium installed)
node scripts/pnpm.mjs run test:e2e
```
