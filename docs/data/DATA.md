# Data & Static Models — Sentraverse

> Authoritative inventory of typed data modules, browser storage, synthetic clinical datasets, and persistence boundaries in `projects/healthcare/sentrahai`.

---

## 1. Zero-Database & Zero-PHI Posture

Sentraverse has **no database**, **no ORM**, **no migrations**, and **no server-side persistence**. All clinical, editorial, and catalog datasets live in version-controlled TypeScript modules bundled at build time. No real patient data or Protected Health Information (PHI) is stored or processed.

---

## 2. Typed Data Modules Inventory

| Module | Primary Consumer(s) | Data Shape & Contents |
|---|---|---|
| [app/insights/data.ts](../../app/insights/data.ts) | `/insights`, `/insights/[slug]`, [app/sitemap.ts](../../app/sitemap.ts) | `Article` interface (`slug`, `title`, `description`, `date`, `category`, `href`, `substackHref`, `image`, `source`) with 5 Medium/Substack publications, `featuredArticles`, `getArticle()`, `formatDate()` |
| [components/sentrapedia/data.ts](../../components/sentrapedia/data.ts) & [diseases-data.ts](../../components/sentrapedia/diseases-data.ts) | `/sentrapedia` ([app/sentrapedia/page.tsx](../../app/sentrapedia/page.tsx)) | `CATEGORIES` (14 specialty domains), `DISEASES` (`Disease` records for 144 SKDI 4A conditions with ICD-10 code, definition, symptoms, diagnosis, first-line therapy, referral red flags), `nationalSources`, `professionalSources`, `internationalSources`, `methodologySteps`, `stats` |
| [components/sentrasim/types.ts](../../components/sentrasim/types.ts) & [data.ts](../../components/sentrasim/data.ts) | [components/SentraSim.tsx](../../components/SentraSim.tsx) | Multi-branch synthetic CAP simulation (`SimulationBranch`, `SimulationState`, `SeverityKey`: `'ringan' \| 'sedang' \| 'berat'`, vitals, labs, trajectory points, clinical reasoning, medications) |
| [components/clinical-trajectory/data.ts](../../components/clinical-trajectory/data.ts) | [components/ClinicalTrajectory.tsx](../../components/ClinicalTrajectory.tsx) | Synthetic 4-visit HTN + DM Type 2 dataset (`DEMO_VISITS`, `VITAL_PARAMS`, `ACUTE_RISKS`, `DRIVERS`, `RECOMMENDATIONS`, `buildPolyline()`) |
| [components/clinical-prognosis/data.ts](../../components/clinical-prognosis/data.ts) | [components/ClinicalPrognosis.tsx](../../components/ClinicalPrognosis.tsx) | Synthetic prognosis charts (`KPI_CARDS`, `SIGNAL_BARS`, `RADAR_DATA`, `SURVIVAL_DATA`, `DOUGHNUT_SEGMENTS`, `HEATMAP`, `JOURNEY`) |
| [components/ekosistem/data.ts](../../components/ekosistem/data.ts) | `/ekosistem` ([app/ekosistem/page.tsx](../../app/ekosistem/page.tsx)) | `PRODUCTS` (`Product` catalog with `ProductStatus`: `'Sudah Dibangun' \| 'Sedang Diuji' \| 'Sedang Dibangun' \| 'Akan Dibangun'`), `APP_DOMAINS` |
| [components/sentrawiki/data.ts](../../components/sentrawiki/data.ts) | `/sentrawiki` ([app/sentrawiki/page.tsx](../../app/sentrawiki/page.tsx)) | `TOC_ITEMS`, `SECTION_IDS`, `INFOBOX_ROWS`, `ENGINES`, `APP_ROWS`, `COMPLIANCE_ROWS`, `REFERENCE_DOCS`, `TECH_SPEC_CARDS` |
| [lib/site-links.ts](../../lib/site-links.ts) | `Navbar`, `Footer`, sections | Typed `siteLinks` route/anchor constants |

---

## 3. Ephemeral Browser State & Machine-Readable Assets

- **Session Storage**: `IntroMotionSplash` ([components/intro-motion-splash.tsx](../../components/intro-motion-splash.tsx)) uses `useSyncExternalStore` over `sessionStorage` key `sentrapedia_intro_seen` so the intro splash shows once per browser tab session without hydration mismatch.
- **Crawler Context ([public/llms.txt](../../public/llms.txt))**: Plain-text summary of Sentra AI's 7 protocols, safety principles, and public routes.
- **Retention & Recovery**: Because all datasets are Git-tracked source files, recovery and versioning are handled entirely through Git history rather than database backups.
