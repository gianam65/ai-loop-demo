# PR: Inventory Badge — MVP

## What & why

Implements the Inventory Badge MVP: a Shopify app that shows a configurable
inventory badge on product pages. Built end-to-end through the AI Operating
System workflow (spec → ADRs → TDD → gates → docs).

- Spec: [`docs/feature-spec.md`](feature-spec.md)
- ADRs: [0001–0004](../.ai/decisions/)
- QA & review: [`docs/qa-and-review.md`](qa-and-review.md)

## Changes

- **Domain** (`src/domain/`): `decideBadge` (threshold rule + `{inventory}`
  substitution + defensive normalization) and `validateSettings` (all-errors-at-once).
- **Backend** (`src/backend/`): Controller → Service → Repository with an
  in-memory adapter behind a `SettingsRepository` interface.
- **Admin** (`web/app/`): pure form reducer (four UI states + live preview),
  HTTP client, and a Polaris + App Bridge page component.
- **Storefront** (`extensions/inventory-badge/`): Theme App Extension Liquid block
  + lightweight responsive CSS.
- **Shell glue** (`web/app/routes/`): Remix loader/action wiring (excluded from
  gates; needs the Shopify CLI scaffold).
- **Docs**: README, architecture, implementation notes, future improvements,
  test design, task list.

## How it was tested

`npm test` — 62 tests across domain, backend (unit + integration), the form
reducer, and the Polaris component (jsdom). Every acceptance criterion AC1–AC9
maps to at least one test; edge cases covered. See `qa-and-review.md` §2.

## Quality gates

- [x] Tests pass — 62/62
- [x] Lint passes — eslint, 0 problems (`no-explicit-any` enforced)
- [x] Build succeeds — `tsc -p tsconfig.build.json`
- [x] Static analysis passes — `tsc --noEmit` strict
- [x] Documentation updated
- [x] Acceptance criteria satisfied — AC1–AC9
- [x] No duplicated logic — single `decideBadge`; Liquid mirror is intentional (ADR-0004)
- [x] Self review completed — five personas (`qa-and-review.md` §3)

## Risk & rollback

- **Risk:** low. No migrations; in-memory storage; additive feature.
- **Rollback:** revert the branch. No data migration to undo.

## Notes for reviewers

- Start with `src/domain/badge.ts` (the heart) and its tests.
- The Shopify shell (`web/app/routes/**`) is transport glue, intentionally outside
  the gates — see `docs/architecture.md` → "Running the Shopify surfaces".
- Known/accepted trade-offs: in-memory persistence (ADR-0003), Liquid/TS rule
  duplication (ADR-0004). Both tracked in `docs/future-improvements.md`.
