# Security Policy — Sentraverse (`@the-abyss/sentraverse`)

_Architected and built by dr. Ferdi Iskandar (the Gaffer) — Sentra Healthcare Solutions_

> **Full security boundaries & threat assessment:** [`docs/security/SECURITY.md`](./docs/security/SECURITY.md)
> **Regulatory & clinical safety boundaries:** [`docs/security/REGULATORY_SAFETY.md`](./docs/security/REGULATORY_SAFETY.md)

---

## Reporting a Vulnerability

**Do not open a public GitHub issue for security vulnerabilities.**

Report privately to:

| Channel | Details |
|---|---|
| Email | `drferdiiskandar@melinda.co.id` |
| Subject line | `[SECURITY] sentraverse — <brief description>` |

Include a clear description, reproduction steps, potential impact, and optional remediation notes.

---

## Security Baseline Summary

- **Zero PHI & Zero Database**: No patient records, user accounts, or persistent databases exist in this repository. All clinical demonstrations (`SentraSim`, `Audrey`, `ClinicalTrajectory`, `ClinicalPrognosis`) and `/api/melinda/ocr` payloads are synthetic.
- **OWASP HTTP Headers**: [next.config.mjs](./next.config.mjs) configures `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection: 1; mode=block`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, and `Content-Security-Policy` on `/(.*)`.
- **Server-Only Secrets Check**: [scripts/deploy-dry-run.mjs](./scripts/deploy-dry-run.mjs) verifies `GEMINI_API_KEY` and `SENTRA_DASHBOARD_URL` never leak into `.next/static/*.js`.
- **API Route Caveat**: `POST /api/sentra-assist` ([app/api/sentra-assist/route.ts](./app/api/sentra-assist/route.ts)) lacks authentication and rate limiting when `GEMINI_API_KEY` is supplied; `POST /api/medical-knowledge` returns `503 DISABLED`.
- **Automated Supply-Chain Audit**: [.github/workflows/security.yml](./.github/workflows/security.yml) runs `pnpm audit --prod --audit-level high` and production license checks.

See [`docs/security/SECURITY.md`](./docs/security/SECURITY.md) for the complete control matrix and known risks.
