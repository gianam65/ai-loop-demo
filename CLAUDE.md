# Inventory Badge — Project Entrypoint

A small Shopify app that renders inventory badges on product pages. Built to
demonstrate a complete AI-driven engineering workflow.

## Operating system

This project follows the **AI Operating System** in [`.ai/`](.ai/). Read
[`.ai/CLAUDE.md`](.ai/CLAUDE.md) first, then start any task at
[`.ai/workflows/README.md`](.ai/workflows/README.md). Do not skip stages or gates.

## Project shape

| Path | Layer |
|------|-------|
| `src/domain/` | Pure business logic — badge decision & settings validation. Framework-agnostic. |
| `src/backend/` | Layered backend: `controllers/` → `services/` → `repositories/`. |
| `src/shared/` | Shared types. |
| `web/` | Shopify Admin frontend (TypeScript, React, Polaris, App Bridge). |
| `extensions/inventory-badge/` | Theme App Extension (Liquid badge block). |
| `docs/` | Architecture overview, implementation notes, future improvements. |

## Verifiable quality gates

```
npm test         # Vitest — domain, backend, web reducer
npm run lint     # ESLint
npm run typecheck# tsc --noEmit (strict)
npm run build    # tsc build of the core
```

The Shopify app shell and Theme Extension require the Shopify CLI + a dev store
to run end-to-end (see `docs/architecture.md` → "Running the Shopify surfaces").
