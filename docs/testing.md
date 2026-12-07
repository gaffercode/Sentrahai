# Testing Pointer — Sentraverse

> Canonical testing strategy: [`docs/engineering/TESTING.md`](./engineering/TESTING.md)
> Executed verification ledger: [`docs/engineering/VERIFICATION.md`](./engineering/VERIFICATION.md)

All lifecycle and quality commands run from the capsule root via `node scripts/pnpm.mjs`:

- `node scripts/pnpm.mjs run typecheck` (`tsc --noEmit`)
- `node scripts/pnpm.mjs run lint` (`eslint .`)
- `node scripts/pnpm.mjs run test` (`node --test "app/**/*.test.mjs" "components/**/*.test.mjs"`)
- `node scripts/pnpm.mjs run build` (`next build --webpack`)
- `node scripts/pnpm.mjs run deploy:dry-run` (`node scripts/deploy-dry-run.mjs`)
- `node scripts/pnpm.mjs run test:e2e` (`playwright test`, local smoke suite)

Read [`docs/engineering/TESTING.md`](./engineering/TESTING.md) for test coverage, fixtures, CI mapping, and explicit coverage gaps.
