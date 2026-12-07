# System Architecture — Sentraverse (`sentrahai.com`)

> Evidence-backed architectural reference for `projects/healthcare/sentrahai` (Next.js 16.3.6 App Router, React 19.2.4, TypeScript 5.9.3). For decision history see [DECISIONS.md](./DECISIONS.md); for API & proxy contracts see [INTEGRATIONS.md](../integrations/INTEGRATIONS.md).

---

## 1. High-Level Topology

Sentraverse is a **static-first Next.js App Router web application** backed by TypeScript data modules, optional server-side API route handlers, and conditional reverse-proxy `rewrites()` in [next.config.mjs](../../next.config.mjs). It has **no database**, **no ORM**, and **no user authentication layer**.

```mermaid
%%{init: {"flowchart": {"htmlLabels": false, "padding": 20}, "themeVariables": {"fontFamily": "monospace", "fontSize": "11px"}}}%%
flowchart TB
  VIS["PUBLIC VISITOR / CLINICIAN"]
  EDGE["NEXT.JS APP ROUTER + OWASP HEADERS"]
  PAGES["STATIC & SSG PAGES\n/, /story, /insights, /sentrapedia, /ekosistem, /sentrawiki, /privacy, /terms"]
  DATA["TYPED STATIC DATA MODULES\ninsights, sentrapedia, sentrasim, ekosistem, sentrawiki"]
  APIS["APP/API ROUTE HANDLERS\n/api/medical-knowledge (503)\n/api/sentra-assist (Edge)\n/api/melinda/chat & ocr (Demo)"]
  PROXY["REWRITES IN next.config.mjs\n/asisten-medis/* & /dashboard/*"]
  EXT["UPSTREAM SERVICES\nGemini API | Assistverse | Sentra Dashboard | Medium"]

  VIS --> EDGE
  EDGE --> PAGES
  EDGE --> APIS
  EDGE --> PROXY
  DATA --> PAGES
  APIS -. GEMINI_API_KEY .-> EXT
  PROXY -. SENTRA_ASSISTVERSE_URL / SENTRA_DASHBOARD_URL .-> EXT

  classDef authority fill:#0D1117,stroke:#F59E0B,color:#ffffff,stroke-width:2px;
  classDef core fill:#0D1117,stroke:#5B8CFF,color:#ffffff,stroke-width:2px;
  classDef surface fill:#0D1117,stroke:#22D3EE,color:#ffffff,stroke-width:1.5px;
  classDef data fill:#0D1117,stroke:#0EA5E9,color:#ffffff,stroke-width:1.5px;
  classDef agent fill:#0D1117,stroke:#8B5CF6,color:#ffffff,stroke-width:2px;
  classDef control fill:#0D1117,stroke:#14B8A6,color:#ffffff,stroke-width:2px;

  class VIS authority;
  class EDGE,PROXY core;
  class PAGES surface;
  class DATA data;
  class APIS agent;
  class EXT control;
```

---

## 2. Runtime Entrypoints & Routing Surface

### Root Shell ([app/layout.tsx](../../app/layout.tsx))

- Loads `Plus_Jakarta_Sans` (`--font-jakarta`) and `Inter` (`--font-inter`) via `next/font/google`.
- Forces `<html lang="id">` dark theme (`color-scheme: dark` in [app/globals.css](../../app/globals.css)).
- Injects an inline `SCROLL_RESET_SCRIPT` in `<head>` setting `history.scrollRestoration = 'manual'` and resetting `window.scrollTo(0, 0)` on hash-less reloads so GSAP ScrollTrigger pin spacers never restore into a mid-page offset.
- Injects Schema.org JSON-LD (`Organization`/`MedicalOrganization`, `WebSite`, `SoftwareApplication`).
- Mounts global providers: `SmoothScrollProvider` ([components/SmoothScrollProvider.tsx](../../components/SmoothScrollProvider.tsx)), `MotionProvider` ([components/MotionProvider.tsx](../../components/MotionProvider.tsx)), and `<SpeedInsights />` (`@vercel/speed-insights/next`).

### Landing Page Composition ([app/page.tsx](../../app/page.tsx))

The landing route `/` renders `<ScrollTriggerSync />` followed by **16 top-level section components** in strict vertical order:

1. `Navbar` ([components/Navbar.tsx](../../components/Navbar.tsx)) — fixed navigation bar + `SentraKineticNav` full-screen overlay
2. `Hero` ([components/Hero.tsx](../../components/Hero.tsx)) — GSAP `SplitText` rotating headline, metric count-up, timed 4-phase Audrey consultation animation (`PHASE_TIMES`), and Pilot Login CTA (`getPilotLoginHref`)
3. `ProjectSlider` ([components/ProjectSlider.tsx](../../components/ProjectSlider.tsx)) — project highlight strip
4. `AboutSentra` ([components/AboutSentra.tsx](../../components/AboutSentra.tsx)) — Sentra context framing
5. `About` ([components/About.tsx](../../components/About.tsx)) — clinical mission & baseline stats
6. `Ecosystem` ([components/Ecosystem.tsx](../../components/Ecosystem.tsx)) — GSAP ScrollTrigger horizontal pinned ecosystem showcase
7. `Clients` ([components/Clients.tsx](../../components/Clients.tsx)) — continuous CSS marquee (`animate-marquee`)
8. `SentraSim` ([components/SentraSim.tsx](../../components/SentraSim.tsx)) — multi-branch interactive CAP simulation (`AssessmentSection`, `CodeTerminal`, `SimulationHero`, `TimelineColumn`, `TrajectoryPanel`)
9. `Interlude` ([components/Interlude.tsx](../../components/Interlude.tsx)) — visual transition band
10. `BlueprintStory` ([components/BlueprintStory.tsx](../../components/BlueprintStory.tsx)) — GSAP-pinned story frames (`Frame`, `SceneAADI`, `SceneConsole`, `SceneTrajectory`)
11. `Showcase` ([components/Showcase.tsx](../../components/Showcase.tsx)) — capability grid (`ThinkingTerminal`)
12. `Services` ([components/Services.tsx](../../components/Services.tsx)) — GSAP horizontal pinned 7-protocol strip with `ScrambleTextPlugin`
13. `ClinicalSuite` ([components/ClinicalSuite.tsx](../../components/ClinicalSuite.tsx)) — tabbed clinical workspace conditionally mounting:
    - Tab 0: `Audrey` ([components/Audrey.tsx](../../components/Audrey.tsx))
    - Tab 1: `ClinicalTrajectory` ([components/ClinicalTrajectory.tsx](../../components/ClinicalTrajectory.tsx))
    - Tab 2: `ClinicalPrognosis` ([components/ClinicalPrognosis.tsx](../../components/ClinicalPrognosis.tsx))
14. `ScrollGallery` ([components/ScrollGallery.tsx](../../components/ScrollGallery.tsx)) — immersive scroll gallery
15. `FAQ` ([components/FAQ.tsx](../../components/FAQ.tsx)) — accordion FAQ
16. `Footer` ([components/Footer.tsx](../../components/Footer.tsx)) — brand plate (`#e9fb5b`), contact lines, email waiting-list `mailto:` builder

### Secondary App Router Pages

- `/story`: [app/story/page.tsx](../../app/story/page.tsx) (+ `layout.tsx`, `opengraph-image.tsx`)
- `/insights`: [app/insights/page.tsx](../../app/insights/page.tsx) + `/insights/[slug]` ([app/insights/[slug]/page.tsx](../../app/insights/[slug]/page.tsx))
- `/sentrapedia`: [app/sentrapedia/page.tsx](../../app/sentrapedia/page.tsx) (+ `IntroMotionSplash`, `SentraAgentNodeGraph`)
- `/ekosistem`: [app/ekosistem/page.tsx](../../app/ekosistem/page.tsx)
- `/sentrawiki`: [app/sentrawiki/page.tsx](../../app/sentrawiki/page.tsx) (+ `EngineCard`, `EngineGraph`, `LibraryGrid`)
- `/privacy`, `/terms`: static legal routes
- SEO generators: [app/sitemap.ts](../../app/sitemap.ts), [app/robots.ts](../../app/robots.ts), [app/opengraph-image.tsx](../../app/opengraph-image.tsx), [public/llms.txt](../../public/llms.txt)

---

## 3. Styling, Motion & Scroll Architecture

- **Design Tokens**: Defined in [app/globals.css](../../app/globals.css) via Tailwind CSS v4 `@theme` and `:root` custom properties (`--sentra-bg: #1e1e1e`, `--sentra-fg: #b7ab98`, `--sentra-accent: #eb5939`, `--sentra-audrey: #c4956a`, and scoped `--sdx-*` tokens under `[data-sentra-sim]`).
- **Governance Tokens**: [lib/design-governance.ts](../../lib/design-governance.ts) exports `layoutGovernance`, `typeGovernance`, `sectionShell()`, and `getPilotLoginHref()` (enforcing an HTTPS allowlist for external pilot login URLs).
- **Smooth Scroll & Pin Ordering**: `useSmoothScroll()` ([lib/use-smooth-scroll.ts](../../lib/use-smooth-scroll.ts)) applies desktop-only wheel lerp smoothing via `window.scrollTo` without breaking GSAP ScrollTrigger. `ScrollTriggerSync` ([components/ui/scrolltrigger-sync.tsx](../../components/ui/scrolltrigger-sync.tsx)) coordinates refresh after fonts load; downstream sections (`ClinicalSuite`) declare `refreshPriority: -3` so trigger positions wait for upstream pinned sections (`Ecosystem`, `BlueprintStory`, `Services`).

---

## 4. Trust Boundaries & Proxy Layer

1. **Browser-to-Next.js Edge**: All routes receive the 7 OWASP security headers configured in [next.config.mjs](../../next.config.mjs).
2. **Next.js-to-Upstream Origins (`rewrites()`)**:
   - `/asisten-medis` and `/asisten-medis/:path*` proxy to `SENTRA_ASSISTVERSE_URL` (default `https://site-assist-seven.vercel.app`).
   - `/dashboard` and `/dashboard/:path*` proxy to `SENTRA_DASHBOARD_URL` only when that variable is set.
   - WebSocket/Socket.IO upgrades are not proxied by Next.js `rewrites()`.
3. **Next.js-to-External AI (`POST /api/sentra-assist`)**: Edge runtime route reading `process.env.GEMINI_API_KEY` server-side; must never expose `GEMINI_API_KEY` to client bundles (enforced by [scripts/deploy-dry-run.mjs](../../scripts/deploy-dry-run.mjs)).

---

## 5. Known Structural Caveats

- [app/google22238cc24e0d1002.html](../../app/google22238cc24e0d1002.html) and [app/privacy/tiktokDlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk.txt](../../app/privacy/tiktokDlHQhqcOSPVh7aSMMbRqQ5fK6ly4Efzk.txt) reside inside `app/` rather than `public/`, so Next.js App Router build traces do not emit static public endpoints for those filenames.
- `src/` and `tests/` contain only `README.md` stub files retained for SAFRS capsule topology compatibility; actual application code resides at root `app/`, `components/`, `lib/`, and `e2e/`.
