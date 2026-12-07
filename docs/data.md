# Data Pointer — Sentraverse

> Canonical data & static model reference: [`docs/data/DATA.md`](./data/DATA.md)
> Security & zero-PHI boundary: [`docs/security/SECURITY.md`](./security/SECURITY.md)

Sentraverse has **no database**, **no ORM**, and **no persistent server-side patient storage**. All clinical showcases (`SentraSim`, `Audrey`, `ClinicalTrajectory`, `ClinicalPrognosis`) use pre-authored synthetic scenarios, and `/sentrapedia` queries static TypeScript datasets (`components/sentrapedia/diseases-data.ts`).

Read [`docs/data/DATA.md`](./data/DATA.md) for the complete module inventory and browser `sessionStorage` details.
