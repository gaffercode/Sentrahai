# API & External Integrations — Sentraverse

> Complete reference for `app/api/*` route handlers, `next.config.mjs` reverse-proxy rewrites, external services, and documented vs unimplemented endpoints.

---

## 1. Internal Next.js API Route Handlers (`app/api/`)

All four route handlers live under `app/api/`:

| Method & Path | Runtime | Source | Input / Output Contract | Status & Caveats |
|---|---|---|---|---|
| `POST /api/medical-knowledge` | Node.js (`force-dynamic`) | [app/api/medical-knowledge/route.ts](../../app/api/medical-knowledge/route.ts) | Returns HTTP `503` `{ status: 'DISABLED', error: 'medical_knowledge_disabled', message: '...' }` | Intentionally disabled during Google exit; guarded by [route.test.mjs](../../app/api/medical-knowledge/route.test.mjs) |
| `POST /api/sentra-assist` | Edge (`runtime = 'edge'`) | [app/api/sentra-assist/route.ts](../../app/api/sentra-assist/route.ts) | Expects `{ messages: { role: 'user' \| 'model'; text: string }[] }`; calls Gemini `gemini-2.0-flash` with Indonesian CDSS `SYSTEM_PROMPT`; returns `{ reply }` or `500`/`upstream status` | Requires `GEMINI_API_KEY`; **no auth, no rate limit, no runtime schema validation**, forwards raw upstream error body; Edge runtime emits deprecation warning in Next.js 16.3.6; unused by frontend UI |
| `POST /api/melinda/chat` | Node.js | [app/api/melinda/chat/route.ts](../../app/api/melinda/chat/route.ts) | Expects `{ message?: string }`; returns `{ sender: 'Melinda', message, timestamp }` (or `500` if empty/invalid) | Static keyword matcher (`anak`/`pediatric`, `kandungan`/`hamil`/`obgyn`) over hardcoded `MELINDA_DOCTORS`; demo-only, unused by frontend UI |
| `POST /api/melinda/ocr` | Node.js | [app/api/melinda/ocr/route.ts](../../app/api/melinda/ocr/route.ts) | Expects `{ imageUrl }`; logs `[Melinda API] Memproses KTP: ...` and returns synthetic mock JSON (`nik: '357101XXXXXXXXXX'`, `nama: 'PASIEN MELINDA DEMO'`) | Mock demo responder; unused by frontend UI |

### Illustrative Endpoint Not Implemented in Code

- [app/sentrapedia/page.tsx](../../app/sentrapedia/page.tsx) includes an "Open Clinical API" modal showing `curl`, `python`, and `typescript` examples calling `POST /api/agent-query`. **No `/api/agent-query` route handler exists** in `app/api/` today.

---

## 2. Reverse-Proxy Rewrites (`next.config.mjs`)

| Source Path | Env Variable | Default Destination | Notes |
|---|---|---|---|
| `/asisten-medis` & `/asisten-medis/:path*` | `SENTRA_ASSISTVERSE_URL` | `https://site-assist-seven.vercel.app` | Always active; forwards to Assistverse deployment |
| `/dashboard` & `/dashboard/:path*` | `SENTRA_DASHBOARD_URL` | None (skipped when unset) | Active only when `SENTRA_DASHBOARD_URL` is configured; WebSocket/Socket.IO upgrades require an external reverse proxy |

---

## 3. External Service & Asset Boundaries

| Integration | Direction | Source | Details |
|---|---|---|---|
| Google Gemini REST API (`generativelanguage.googleapis.com`) | Outbound (`POST`) | [app/api/sentra-assist/route.ts](../../app/api/sentra-assist/route.ts) | Authenticated via `GEMINI_API_KEY` query parameter on `gemini-2.0-flash:generateContent` |
| Medium & Substack (`medium.com`, `drferdiiskandar.substack.com`) | Outbound links & `permanentRedirect` | [app/insights/data.ts](../../app/insights/data.ts), [app/insights/[slug]/page.tsx](../../app/insights/[slug]/page.tsx) | Visiting `/insights/[slug]` permanently redirects to the Medium article URL |
| Vercel Speed Insights | Client telemetry | [app/layout.tsx](../../app/layout.tsx) | `<SpeedInsights />` from `@vercel/speed-insights/next` |
| Google Fonts (`Plus Jakarta Sans`, `Inter`, `Newsreader`) | Build-time fetch | [app/layout.tsx](../../app/layout.tsx), [app/insights/page.tsx](../../app/insights/page.tsx) | Downloaded and self-hosted by `next/font/google` at build time |
| Remote Image CDNs (`framerusercontent.com`, `images.unsplash.com`, `cdn-images-1.medium.com`) | Browser / `next/image` | [next.config.mjs](../../next.config.mjs) | Allowlisted via `images.remotePatterns` and CSP `img-src` |
| Mail client (`mailto:`) | Client browser action | [components/Footer.tsx](../../components/Footer.tsx) | Opens `mailto:drferdiiskandar@sentrahai.com` draft for waiting list |
