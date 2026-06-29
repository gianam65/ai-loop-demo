# Implementation Notes — Inventory Badge

The non-obvious *why* behind the code. Read before modifying.

## Overview

A pure domain rule (`decideBadge`) drives everything. The backend is a thin
layered wrapper around it; the Admin is a thin React renderer over a pure
reducer; the storefront mirrors the rule in Liquid.

## Key decisions (local)

- **Pure reducer for the Admin form (`settingsForm.ts`).** All four UI states,
  validation, and the live preview are modeled as a pure state machine so they
  are unit-testable without React/Polaris. `SettingsPage.tsx` only wires effects
  (load/save) and Polaris markup. This is why the component test can mock Polaris
  entirely and still meaningfully assert behavior.
- **Validation returns *all* field errors at once**, not the first. The UI shows
  every problem in one pass — better UX and a clearer contract.
- **Defensive normalization in the domain**, not the callers: negative inventory
  → 0, unknown icon → `none`. Bad upstream/storage data degrades gracefully and
  never throws on the render path.

## Non-obvious details

- **`{inventory}` substitution uses `split().join()`**, not `replaceAll`, only to
  keep the target lib floor low; behavior is identical (replaces every occurrence).
- **Threshold is inclusive** (`inventory <= threshold`). "Only 5 left" at exactly
  5 is intended (AC2). Changing this is a spec change, not a refactor.
- **Two `@types/react` copies** — Polaris pulls `@types/react@19` transitively,
  which clashes with our React 18 types and breaks JSX typing. Pinned via a
  `package.json` `overrides` entry to a single v18. If JSX types ever break after
  a dependency bump, check for a duplicate `@types/react` first.
- **`tsconfig.types` must include `react`/`react-dom`.** Because we list
  `types: [...]` (for `vitest/globals`), the array is exhaustive — omitting
  `react` drops the global `JSX` namespace and every `.tsx` fails to typecheck.
- **`web/app/routes/**` is excluded from gates.** It imports Remix/Shopify
  packages that only exist after `shopify app` scaffolding. The logic it calls is
  gated; the routes are transport glue. See `architecture.md`.

## Trade-offs accepted

- **In-memory persistence** (ADR-0003): not durable across restarts. Acceptable
  for the MVP/demo; see `future-improvements.md`.
- **Rule duplicated in Liquid** (ADR-0004): kept trivial; App-Proxy unification is
  a future improvement.

## How to extend

- **New field on the badge:** add it to `BadgeSettings` (`src/shared/types.ts`),
  extend `validateSettings`, thread it through `decideBadge`, the reducer, the
  Polaris form, and the Liquid block + schema. Tests first in each.
- **Real database:** implement `SettingsRepository` and swap it in `container.ts`.

## Pointers

- Spec: `feature-spec.md` · Test design: `test-design.md` · ADRs: `../.ai/decisions/`
- Domain: `src/domain/` · Backend: `src/backend/` · Admin: `web/app/`
