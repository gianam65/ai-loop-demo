# ADR 0002: Technology stack

- **Status:** Accepted
- **Date:** 2026-06-29
- **Deciders:** Founding engineer

## Context

Inventory Badge is a Shopify app needing: an embedded Admin UI, a backend to
store settings, and a storefront Theme App Extension. The product brief mandates
TypeScript, functional React components, Polaris, and App Bridge for the
frontend, and a clean layered backend. We also need the core logic to be
exhaustively unit-testable in this environment without a Shopify dev store.

## Options considered

1. **Shopify Remix app template + Prisma** — the official, batteries-included
   path. Embedded admin, sessions, webhooks handled. Heavy to run fully offline.
2. **Custom Node/Express + React SPA** — more control, but re-implements what the
   official template gives for free and diverges from Shopify conventions.
3. **Hybrid (chosen):** Follow Shopify's official template conventions for the
   app shell, but keep all business logic in a framework-agnostic TypeScript core
   (`src/`) that is fully unit-tested with Vitest, independent of Shopify runtime.

## Decision

Use TypeScript end-to-end. Structure the repo so that:

- `src/` holds the **framework-agnostic core** (domain + layered backend), tested
  with Vitest, type-checked with `tsc` (strict), linted with ESLint.
- `web/` holds the **Admin frontend** (React functional components + Polaris +
  App Bridge), following the Shopify Remix template conventions.
- `extensions/` holds the **Theme App Extension** (Liquid).

Toolchain: TypeScript (strict) · Vitest · ESLint (with `no-explicit-any`). These
are the verifiable quality gates that run in any environment.

## Consequences

- **Positive:** the engineering-critical logic is fully testable and gate-checked
  here and now; the Shopify-specific shell stays thin and idiomatic.
- **Trade-offs:** the Admin route and Theme Extension require the Shopify CLI + a
  dev store to run end-to-end; that is documented, not hidden.
- **Follow-ups:** a future iteration can wire the official `shopify app` template
  and a real database (see ADR-0003) without changing the core.

## Compliance

The core's gates (`npm test`, `npm run lint`, `npm run typecheck`, `npm run build`)
must pass before any commit. Shopify-surface limitations are documented in
`docs/architecture.md`.
