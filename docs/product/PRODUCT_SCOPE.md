# Product Scope — Sentraverse (`sentrahai.com`)

> Canonical product definition and scope boundaries for Sentraverse (`@the-abyss/sentraverse`, `projects/healthcare/sentrahai`).

---

## 1. Purpose & Problem Statement

Sentraverse is the public marketing website, clinical-AI product showcase, and open reference hub for **Sentra Healthcare AI** (`sentrahai.com`). It translates Sentra's clinical decision-support mission, medical governance boundaries, primary-care disease reference, and ecosystem architecture into a single public web surface.

### Problems Addressed

1. **Legibility of clinical AI posture**: External clinicians, Puskesmas/hospital operators, and technical partners need clear, bounded visibility into how Sentra's Clinical Decision Support System (CDSS) assists reasoning without claiming to replace licensed clinicians.
2. **Primary-care clinical reference access**: Indonesian primary-care clinicians (FKTP) and health-AI integrators need fast lookup of 144 SKDI 4A conditions mapped to ICD-10 codes, first-line therapies, and referral red flags (`/sentrapedia`).
3. **Ecosystem & platform routing**: Visitors need unified discovery across Sentra's narrative landing page (`/`), founder & clinical advisory context (`/story`), published essays (`/insights`), modular product catalog (`/ekosistem`), technical knowledge base (`/sentrawiki`), legal notices (`/privacy`, `/terms`), and upstream platform proxies (`/dashboard`, `/asisten-medis`).

---

## 2. Intended Users & Accountable Operators

| Role | Interaction Surface | Authority / Boundary |
|---|---|---|
| Public visitors & patients | `/`, `/story`, `/insights`, `/privacy`, `/terms` | Informational only; no clinical intake or account creation |
| Primary-care clinicians (FKTP) & doctors | `/`, `/sentrapedia`, `/ekosistem`, `/sentrawiki` | Reference lookup and interactive CDSS demos; full clinical decision authority remains human |
| Hospital / Puskesmas administrators & partners | `/`, `/story`, `/ekosistem`, Footer waiting-list `mailto:` draft | Evaluation and pilot inquiry via email (`drferdiiskandar@sentrahai.com`) |
| Product owner & clinical steward | Repository & clinical copy sign-off | Chief (`dr. Ferdi Iskandar`) owns all clinical claims, governance, and publication approval |
| Engineering / repository maintainers | Codebase, CI, verification scripts | Scoped engineering within `AGENTS.md` and `docs/governance/BOUNDARIES.md` |

---

## 3. Implemented Public Surfaces & Workflows

### App Router Pages (`app/`)

| Route | Source | Workflow & Content |
|---|---|---|
| `/` | [app/page.tsx](../../app/page.tsx) | 16-section scroll-driven landing page (`Navbar` through `Footer`) featuring animated Audrey consultation phases (`Hero`), interactive CAP clinical simulation (`SentraSim`), pinned blueprint stories (`BlueprintStory`), 7 clinical protocols (`Services`), and tabbed `ClinicalSuite` (`Audrey`, `ClinicalTrajectory`, `ClinicalPrognosis`) |
| `/story` | [app/story/page.tsx](../../app/story/page.tsx) | Founder narrative, clinical advisors, team profiles, and milestone story |
| `/insights` | [app/insights/page.tsx](../../app/insights/page.tsx) | Editorial index displaying 5 Medium/Substack publications from [app/insights/data.ts](../../app/insights/data.ts) |
| `/insights/[slug]` | [app/insights/[slug]/page.tsx](../../app/insights/[slug]/page.tsx) | Statically generated per-slug metadata + `permanentRedirect` to external Medium articles (`robots: index=false, follow=true`) |
| `/sentrapedia` | [app/sentrapedia/page.tsx](../../app/sentrapedia/page.tsx) | Interactive search & 14-specialty filter over 144 SKDI 4A conditions (`components/sentrapedia/diseases-data.ts`), detail drawer, `IntroMotionSplash` (`sessionStorage`), and `SentraAgentNodeGraph` |
| `/ekosistem` | [app/ekosistem/page.tsx](../../app/ekosistem/page.tsx) | Filterable catalog of Sentra modules and status classifications (`components/ekosistem/data.ts`) |
| `/sentrawiki` | [app/sentrawiki/page.tsx](../../app/sentrawiki/page.tsx) | Scroll-spied architecture, governance, engine cards, and compliance overview adapted from internal Sentra documentation |
| `/privacy` | [app/privacy/page.tsx](../../app/privacy/page.tsx) | User-facing Bahasa Indonesia privacy policy |
| `/terms` | [app/terms/page.tsx](../../app/terms/page.tsx) | Bahasa Indonesia terms of service establishing CDSS non-replacement posture |

### Backend API & Proxy Surfaces

| Interface | Source | Current State |
|---|---|---|
| `POST /api/medical-knowledge` | [app/api/medical-knowledge/route.ts](../../app/api/medical-knowledge/route.ts) | **Disabled** (`503`, `status: 'DISABLED'`) during Google exit |
| `POST /api/sentra-assist` | [app/api/sentra-assist/route.ts](../../app/api/sentra-assist/route.ts) | **Implemented (Edge)** Gemini proxy requiring `GEMINI_API_KEY`; not wired into current frontend pages |
| `POST /api/melinda/chat` | [app/api/melinda/chat/route.ts](../../app/api/melinda/chat/route.ts) | **Demo/Mock** keyword-matching schedule responder for RSIA Melinda Kediri |
| `POST /api/melinda/ocr` | [app/api/melinda/ocr/route.ts](../../app/api/melinda/ocr/route.ts) | **Demo/Mock** synthetic KTP OCR JSON responder (`PASIEN MELINDA DEMO`) |
| `/asisten-medis/*` & `/dashboard/*` | [next.config.mjs](../../next.config.mjs) | Reverse-proxy `rewrites()` to upstream `SENTRA_ASSISTVERSE_URL` and optional `SENTRA_DASHBOARD_URL` |

---

## 4. Explicit Non-Scope

Sentraverse does **not** provide:

- Electronic Medical Record (EMR) persistence, patient registration storage, or database-backed clinical records (there is no database in this capsule).
- Live authenticated clinician sessions or patient portals (handled by upstream `/dashboard` when `SENTRA_DASHBOARD_URL` is configured).
- Certified medical device diagnosis or autonomous prescribing.
- Real-time WebSocket/Socket.IO proxying inside Next.js `rewrites()` (requires edge/reverse-proxy configuration outside Next.js).
- The 3D/canvas neural journey experience, which was split into a separate capsule (`projects/healthcare/sentraverse-neural`; see [DECISIONS.md](../architecture/DECISIONS.md)).

---

## 5. Functional & Non-Functional Requirements

### Functional Requirements

- Serve static/SSG public pages cleanly with working navigation (`lib/site-links.ts`), responsive layouts, and valid SEO endpoints (`/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/opengraph-image`).
- Present interactive clinical showcases (`SentraSim`, `ClinicalTrajectory`, `ClinicalPrognosis`, `Audrey`) using strictly synthetic, pre-authored scenarios.
- Enforce clinical disclaimers and non-medical-device posture across UI copy, [LICENSE](../../LICENSE), and `/terms`.

### Non-Functional Requirements

- **Runtime baseline**: Node.js `>=24 <25`, `pnpm@11.21.0`, strict TypeScript (`strict: true`), ESLint zero-error gate.
- **Security headers**: OWASP headers (`CSP`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) applied to `/(.*)` in [next.config.mjs](../../next.config.mjs).
- **Zero PHI/secrets**: No patient data, credentials, or server-only env names (`GEMINI_API_KEY`, `SENTRA_DASHBOARD_URL`) in client bundles (checked by [scripts/deploy-dry-run.mjs](../../scripts/deploy-dry-run.mjs)).

---

## 6. Known Limitations & Open Gaps

1. **Sentrapedia Open Clinical API Modal**: [app/sentrapedia/page.tsx](../../app/sentrapedia/page.tsx) displays integration snippets referencing `POST /api/agent-query`, which is not implemented in `app/api/`.
2. **Domain verification file placement**: [app/google22238cc24e0d1002.html](../../app/google22238cc24e0d1002.html) and [app/privacy/tiktokDlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk.txt](../../app/privacy/tiktokDlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk.txt) sit under `app/` instead of `public/`, so Next.js App Router does not serve them as static public routes.
3. **Waiting list submission**: [components/Footer.tsx](../../components/Footer.tsx) opens a local `mailto:` draft rather than submitting to a backend persistence endpoint.
4. **Unused frontend API endpoints**: `/api/sentra-assist`, `/api/melinda/chat`, and `/api/melinda/ocr` have no active UI callers in `app/` or `components/`.
