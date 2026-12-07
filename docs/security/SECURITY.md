# Security Boundaries — Sentraverse

> Security architecture, data boundaries, API route risks, secrets handling, and vulnerability reporting for `projects/healthcare/sentrahai`.

---

## 1. Data Classification & Privacy Boundary

| Data Class | Present in Codebase? | Storage / Flow |
|---|---|---|
| Protected Health Information (PHI) / real patient records | **No** | Zero real patient records exist in code or static modules; all interactive clinical cases (`SentraSim`, `Audrey`, `ClinicalTrajectory`, `ClinicalPrognosis`) and `/api/melinda/ocr` responses are synthetic demo data. |
| User accounts / credentials / sessions | **No** | No authentication system, database, or session cookie is implemented in Sentraverse. |
| Ephemeral browser state | **Yes (minimal)** | `IntroMotionSplash` ([components/intro-motion-splash.tsx](../../components/intro-motion-splash.tsx)) stores `'true'` under `sessionStorage` key `sentrapedia_intro_seen` locally in the browser. |
| Secrets (`GEMINI_API_KEY`) | **Server-side env only** | Read exclusively in Edge route [app/api/sentra-assist/route.ts](../../app/api/sentra-assist/route.ts); never embedded in client code or `NEXT_PUBLIC_*`. |
| Waiting list email input | **Local `mailto:` only** | [components/Footer.tsx](../../components/Footer.tsx) builds a client-side `mailto:drferdiiskandar@sentrahai.com` URL and does not transmit email addresses to any Sentraverse backend endpoint. |

---

## 2. HTTP Security Headers & Content Security Policy

[next.config.mjs](../../next.config.mjs) injects OWASP baseline headers for `source: '/(.*)'`:

| Header | Value | Security Role |
|---|---|---|
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing |
| `X-Frame-Options` | `DENY` | Blocks iframe clickjacking |
| `X-XSS-Protection` | `1; mode=block` | Legacy XSS filter hint |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Bounds cross-origin referrer leakage |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` | Disables sensitive browser hardware APIs |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Enforces HTTPS for 2 years |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://framerusercontent.com https://images.unsplash.com https://cdn-images-1.medium.com; connect-src 'self'; frame-ancestors 'none'` | Restricts script, style, font, image, and frame origins |

**Known CSP Limitation:** `script-src` includes `'unsafe-inline'` and `'unsafe-eval'`; a nonce-based CSP has not yet been implemented.

---

## 3. Remote Image & External Link Allowlists

- **Image Domains (`next.config.mjs`)**: `images.remotePatterns` permits `framerusercontent.com`, `images.unsplash.com`, and `cdn-images-1.medium.com` over HTTPS.
- **Pilot Login URL Validation ([lib/design-governance.ts](../../lib/design-governance.ts))**: `getPilotLoginHref()` restricts `NEXT_PUBLIC_PILOT_LOGIN_URL` to relative paths starting with `/` or HTTPS URLs matching `ALLOWED_PILOT_LOGIN_HOSTS` (`sentrahai.com`, `www.sentrahai.com`, `app.sentrahai.com`, `pilot.sentrahai.com`, `dashboard.sentrahai.com`), defaulting safely to `/dashboard`.

---

## 4. API Route Security Posture & Identified Risks

| Endpoint | Auth | Rate Limit | Input Validation | Observed Risks / Mitigations |
|---|---|---|---|---|
| `POST /api/medical-knowledge` | N/A | N/A | N/A | Intentionally disabled (`503 DISABLED`); minimal surface |
| `POST /api/sentra-assist` | **None** | **None** | **None** (casts JSON body directly) | **Risk:** When `GEMINI_API_KEY` is configured, unauthenticated callers can invoke Gemini `gemini-2.0-flash` without rate limiting, and non-OK upstream responses forward `await geminiRes.text()` verbatim. Must not enable `GEMINI_API_KEY` in untrusted environments without adding auth/rate-limiting/error sanitization. |
| `POST /api/melinda/chat` | None | None | Checks truthy `message` | Static in-memory doctor schedule match only; no external calls |
| `POST /api/melinda/ocr` | None | None | Destructures `imageUrl` | Returns synthetic demo payload; calls `console.log(\`[Melinda API] Memproses KTP: ${imageUrl}\`)` — do not supply real user URLs/PII |

---

## 5. Secrets & Supply-Chain Controls

- **Client Bundle Leak Guard ([scripts/deploy-dry-run.mjs](../../scripts/deploy-dry-run.mjs))**: Scans `.next/static/**/*.js` to ensure `GEMINI_API_KEY` and `SENTRA_DASHBOARD_URL` never appear in client bundles.
- **Git Exclusion ([.gitignore](../../.gitignore))**: Excludes `.env`, `.env.*` (except `.env.example`), `*.pem`, `*.key`, and all local AI agent directories (`.agents/`, `.claude/`, `.codex/`, `.gemini/`, etc.).
- **Transitive Dependency Overrides ([pnpm-workspace.yaml](../../pnpm-workspace.yaml))**: Enforces `postcss >=8.5.23` and `sharp >=0.35.4`.
- **CI Security Audit ([.github/workflows/security.yml](../../.github/workflows/security.yml))**: Runs weekly (`0 8 * * 1`) and on `main`/`master` PRs/pushes: `pnpm audit --prod --audit-level high` and a license check blocking strong copyleft (`GPL-3.0`, `AGPL` while permitting `LGPL-3.0`).

---

## 6. Vulnerability Reporting & Unverified Production Posture

- **Report privately to**: `drferdiiskandar@melinda.co.id` (Subject: `[SECURITY] sentra-main — <brief description>`). Do not open public GitHub issues for security vulnerabilities.
- **Unverified**: Edge WAF rules, TLS termination, hosting-platform IAM, and runtime log retention on the live production host (`sentrahai.com`) cannot be verified from this local repository.
