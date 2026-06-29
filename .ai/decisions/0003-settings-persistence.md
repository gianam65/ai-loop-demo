# ADR 0003: Settings persistence behind a repository interface

- **Status:** Accepted
- **Date:** 2026-06-29
- **Deciders:** Founding engineer

## Context

The app stores one `BadgeSettings` record per shop. We must persist and retrieve
it. We want clean layering (the service must not know how storage works) and we
want the MVP to run and be tested without provisioning a database, while leaving
a real database a drop-in change.

## Options considered

1. **Direct DB calls in the service** — fast to write, but couples business logic
   to storage, violates the layered-architecture standard, and is hard to test.
2. **Prisma/SQLite from day one** — production-shaped, but adds infra and a
   migration step to an MVP whose point is the workflow, not the datastore.
3. **`SettingsRepository` interface + in-memory implementation (chosen)** — the
   service depends on an interface; the MVP ships an in-memory adapter; a real DB
   adapter implements the same interface later with no change to callers.

## Decision

Define a `SettingsRepository` interface (`get(shop)`, `save(shop, settings)`).
Ship `InMemorySettingsRepository` for the MVP and tests. The service and
controller depend only on the interface (dependency inversion).

## Consequences

- **Positive:** clean boundaries; trivially testable; storage is swappable.
- **Negative / trade-off:** in-memory storage is not durable — settings reset on
  process restart. Acceptable for the MVP/demo; recorded as tech debt for
  productionization.
- **Follow-ups:** add a persistent adapter (e.g. Prisma + the Shopify session
  storage DB) implementing `SettingsRepository`. Tracked in `docs/future-improvements.md`.

## Compliance

Repositories only access storage; services depend on the interface, never a
concrete store. Enforced by the Architect self-review persona.
