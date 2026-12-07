# Architecture Summary — Sentraverse (`@the-abyss/sentraverse`)

_Architected and built by dr. Ferdi Iskandar (the Gaffer) — Sentra Healthcare Solutions_

> **Canonical deep-dive:** [`docs/architecture/ARCHITECTURE.md`](./docs/architecture/ARCHITECTURE.md)
> **Decision register:** [`docs/architecture/DECISIONS.md`](./docs/architecture/DECISIONS.md)
> **Historical ADR:** [`docs/adr-001-nextjs-app-router.md`](./docs/adr-001-nextjs-app-router.md)

---

## Overview

Sentraverse (`sentrahai.com`) is a static-first **Next.js 16.3.6** App Router web application built with **React 19.2.4**, **TypeScript 5.9.3** (strict mode), **Tailwind CSS 4.2.1** (`@theme` in [app/globals.css](./app/globals.css)), **GSAP 3.14.2**, and **Framer Motion 12.35.2**.

It has **no database** and **no user authentication**. All editorial, ecosystem, and SKDI 4A disease reference datasets reside in typed static TypeScript modules, supplemented by 4 route handlers in `app/api/` and conditional reverse-proxy rewrites in [next.config.mjs](./next.config.mjs).

---

## Core Surfaces

| Surface | Path | Implementation |
|---|---|---|
| Landing showcase | `/` | [app/page.tsx](./app/page.tsx) — 16 section components (`Navbar` through `Footer`, including `ClinicalSuite` composing `Audrey`, `ClinicalTrajectory`, and `ClinicalPrognosis`) |
| Founder story | `/story` | [app/story/page.tsx](./app/story/page.tsx) |
| Clinical essays | `/insights`, `/insights/[slug]` | [app/insights/page.tsx](./app/insights/page.tsx), [app/insights/data.ts](./app/insights/data.ts) (5 Medium/Substack publications) |
| Primary-care compendium | `/sentrapedia` | [app/sentrapedia/page.tsx](./app/sentrapedia/page.tsx) (144 SKDI 4A conditions) |
| Product catalog & wiki | `/ekosistem`, `/sentrawiki` | [app/ekosistem/page.tsx](./app/ekosistem/page.tsx), [app/sentrawiki/page.tsx](./app/sentrawiki/page.tsx) |
| Legal & discovery | `/privacy`, `/terms`, `/sitemap.xml`, `/robots.txt`, `/llms.txt` | App Router routes + [public/llms.txt](./public/llms.txt) |
| API route handlers | `/api/medical-knowledge`, `/api/sentra-assist`, `/api/melinda/{chat,ocr}` | [docs/integrations/INTEGRATIONS.md](./docs/integrations/INTEGRATIONS.md) |
| Proxy rewrites | `/asisten-medis/*`, `/dashboard/*` | [next.config.mjs](./next.config.mjs) |

For component internals, scroll-trigger synchronization, trust boundaries, and known structural caveats, see [`docs/architecture/ARCHITECTURE.md`](./docs/architecture/ARCHITECTURE.md).
