# ADR 0004: Badge decision lives in a pure domain layer

- **Status:** Accepted
- **Date:** 2026-06-29
- **Deciders:** Founding engineer

## Context

The core of the product is one decision: *given settings and an inventory count,
should a badge show and with what text?* This logic is used (a) by the backend
when serving/previewing settings and (b) conceptually by the storefront when
rendering. It must be exhaustively testable and must not be duplicated.

## Options considered

1. **Inline the logic in the controller/route** — quick, but buries business
   rules in transport code, blocks reuse, and violates the backend standard.
2. **Put it in the service layer only** — testable, but the service also handles
   orchestration/validation; mixing the pure rule in makes both harder to reason about.
3. **A pure domain function (chosen)** — `decideBadge(settings, inventory)` with no
   I/O, no framework, returning a plain result. Services and previews call it.

## Decision

Implement the badge rule as a pure function in `src/domain/badge.ts`:

```
decideBadge(settings, inventory) -> { visible: false } | { visible: true, text, color, icon }
```

It performs the threshold comparison, defensive normalization (negative inventory
→ 0, unknown icon → none), and `{inventory}` template substitution. No I/O.

## Consequences

- **Positive:** exhaustive unit tests cover every acceptance criterion at the
  cheapest level; the rule has exactly one home; reused by service and preview.
- **Trade-off:** the Theme Extension (Liquid) re-expresses the same rule for the
  MVP and could drift. Mitigated by keeping the Liquid trivial and documenting the
  single source of truth; a future App-Proxy render would unify them.
- **Follow-ups:** consider server-side storefront rendering via App Proxy to share
  this one function (see `docs/future-improvements.md`).

## Compliance

No badge decision logic may live in controllers, services, or React components —
they call `decideBadge`. Enforced by the Architect and Reviewer personas.
