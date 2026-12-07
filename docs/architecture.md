# Architecture Pointer — Sentraverse

> Canonical architecture specification: [`docs/architecture/ARCHITECTURE.md`](./architecture/ARCHITECTURE.md)
> Root summary: [`ARCHITECTURE.md`](../ARCHITECTURE.md)
> Decision register: [`docs/architecture/DECISIONS.md`](./architecture/DECISIONS.md)

Sentraverse (`sentrahai.com`) is a static-first **Next.js 16.3.6** App Router application with **React 19.2.4**, **TypeScript 5.9.3**, **Tailwind CSS v4**, **Framer Motion**, and **GSAP ScrollTrigger**. It has no database and serves typed static data modules alongside 4 `app/api/*` route handlers and conditional `next.config.mjs` rewrites (`/asisten-medis/*`, `/dashboard/*`).

Read [`docs/architecture/ARCHITECTURE.md`](./architecture/ARCHITECTURE.md) for the complete component map, signal flow, and trust boundaries.
