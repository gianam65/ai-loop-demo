# Architecture Overview — Inventory Badge

## Layers & dependency direction

Dependencies point inward toward the pure domain. Nothing in the domain knows
about transport, storage, React, or Shopify.

```
┌──────────────────────────────────────────────────────────────┐
│  Surfaces                                                      │
│                                                                │
│  Admin (web/app)              Storefront (extensions/…)        │
│  ├ SettingsPage.tsx (Polaris) ├ blocks/badge.liquid           │
│  ├ settingsForm.ts (reducer)  └ assets/inventory-badge.css    │
│  └ api.ts (HTTP client)          mirrors decideBadge rule      │
│         │                                                      │
│  routes/ (Remix glue — outside gates)                          │
│  ├ app._index.tsx   → renders SettingsPage                     │
│  └ api.settings.ts  → loader/action → controller              │
└─────────┬──────────────────────────────────────────────────────┘
          ▼
┌──────────────────────────────────────────────────────────────┐
│  Backend (src/backend)                                         │
│  Controller  → transport: guard request, map status (200/400/422)
│      ▼                                                          │
│  Service     → business use cases: validate, persist, preview  │
│      ▼                                                          │
│  Repository  → storage contract (interface)                    │
│      ▼                                                          │
│  InMemorySettingsRepository (MVP adapter)                      │
└─────────┬──────────────────────────────────────────────────────┘
          ▼
┌──────────────────────────────────────────────────────────────┐
│  Domain (src/domain) — pure, no I/O                            │
│  decideBadge(settings, inventory) → show/hide + resolved text  │
│  validateSettings(input) → ok | field errors                  │
│  shared/types.ts: BadgeSettings, Icon                          │
└──────────────────────────────────────────────────────────────┘
```

Composition happens once in `web/app/server/container.ts` (the only place
concrete classes are chosen).

## Key decisions (ADRs)

- [ADR-0001](../.ai/decisions/0001-record-architecture-decisions.md) — use ADRs.
- [ADR-0002](../.ai/decisions/0002-tech-stack.md) — TypeScript core + Shopify shell; Vitest/ESLint/tsc gates.
- [ADR-0003](../.ai/decisions/0003-settings-persistence.md) — persistence behind a repository interface; in-memory for MVP.
- [ADR-0004](../.ai/decisions/0004-badge-decision-in-domain-layer.md) — the badge rule is one pure function.

## Request flows

**Load settings.** Admin mounts → `api.ts` GET `/api/settings` → `api.settings.ts`
loader authenticates the shop → `controller.handleGet(shop)` →
`service.getSettings` → repository (or defaults if none) → `200` + settings.

**Save settings.** Admin Save → POST `/api/settings` with the form values →
`controller.handleSave(shop, body)` → `400` if body not an object →
`service.saveSettings` validates → `422` + field errors on invalid (store
untouched) or persist + `200` on valid.

**Render badge (storefront).** Theme block reads its merchant settings and the
variant inventory, applies the same rule as `decideBadge`, and renders the badge
(or nothing).

## Status code contract

| Code | When |
|------|------|
| 200 | Success; settings returned |
| 400 | Malformed request (missing shop, non-object body) |
| 422 | Well-formed but invalid settings (field-level errors) |

## Running the Shopify surfaces

The gated surface (`src/**`, `web/app/*.ts(x)` except `routes/`) is complete and
tested. The Shopify-specific shell is intentionally thin and **excluded from
typecheck/lint** because it needs packages that only exist after scaffolding with
the Shopify CLI (`@remix-run/*`, `web/app/shopify.server`, App Bridge Provider,
session storage):

1. Scaffold the official app: `npm create @shopify/app@latest`.
2. Copy `src/`, `web/app/`, and `extensions/` into the generated project.
3. Add a `shopify.server` (from the template) exposing `authenticate.admin`.
4. `shopify app dev` to run the embedded Admin; add the **Inventory Badge** block
   to the product template in the theme editor to see the storefront badge.

For production durability, replace `InMemorySettingsRepository` with a persistent
implementation of `SettingsRepository` (e.g. Prisma) in `container.ts` — no other
code changes (ADR-0003).
