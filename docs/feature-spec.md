# Feature Specification: Inventory Badge (MVP)

- **Status:** Approved
- **Priority · Complexity:** B · M
- **Owner:** Founding engineer
- **Related:** [ADR-0001](../.ai/decisions/0001-record-architecture-decisions.md),
  [ADR-0002](../.ai/decisions/0002-tech-stack.md),
  [ADR-0003](../.ai/decisions/0003-settings-persistence.md),
  [ADR-0004](../.ai/decisions/0004-badge-decision-in-domain-layer.md)

## Goal

Let a Shopify merchant display an inventory-related badge on product pages
(e.g. "Only 5 left", "In Stock", "Sold Out") without writing code. The merchant
configures the badge once in the Admin; the storefront renders it via a Theme
App Extension. This project exists to demonstrate a complete, disciplined,
AI-driven engineering workflow on a small, clean codebase.

## Scope

**In scope (MVP)**

- A single configurable badge with: text template, color, icon, and an inventory threshold.
- Decision logic: if `inventory <= threshold`, show the low-stock badge with the
  live inventory substituted into the text template; otherwise show nothing.
- Backend: store and retrieve one settings record per shop, via a clean layered
  API (`save settings`, `get settings`).
- Admin frontend: a Polaris page to edit settings, preview the badge, and save,
  with loading / empty / error / success states.
- Theme App Extension: a lightweight, responsive Liquid block that renders the
  badge using the saved settings and the product's inventory.

**Out of scope (explicitly)**

- Multiple badges, badge rules engine, per-product overrides.
- Scheduling, A/B testing, analytics.
- Billing / pricing plans.
- Internationalization of merchant-entered text (the template is passed through verbatim).
- Real Shopify OAuth/session hardening beyond what the standard app template provides.

## Domain model

```
BadgeSettings {
  enabled:    boolean
  text:       string   // template containing the {inventory} placeholder, e.g. "Only {inventory} left"
  color:      string   // CSS color (hex #RGB/#RRGGBB)
  icon:       string   // one of a fixed allow-list (see ICONS)
  threshold:  integer  // >= 0; show badge when inventory <= threshold
}
```

`icon ∈ { none, fire, check, cross, sparkle }`.

## Acceptance criteria

Each maps to tests in [`test-design.md`](test-design.md).

- [ ] **AC1 — Below threshold renders.** Given enabled settings with `threshold = 5`
  and text `"Only {inventory} left"`, when product `inventory = 3`, then the badge
  renders with text `"Only 3 left"`, the configured color, and icon.
- [ ] **AC2 — Equal to threshold renders.** Given `threshold = 5`, when
  `inventory = 5`, then the badge renders (`"Only 5 left"`). The boundary is inclusive.
- [ ] **AC3 — Above threshold renders nothing.** Given `threshold = 5`, when
  `inventory = 6`, then no badge is produced (decision = hidden).
- [ ] **AC4 — Disabled renders nothing.** Given `enabled = false`, for any
  inventory, then no badge is produced.
- [ ] **AC5 — Missing configuration is safe.** Given no settings stored for a shop,
  when settings are retrieved, then defaults are returned and no badge renders until
  the merchant enables and saves. The system never throws on missing config.
- [ ] **AC6 — Invalid configuration is rejected on save.** Given an invalid payload
  (negative threshold, non-integer threshold, empty text, malformed color, unknown
  icon), when the merchant saves, then the save is rejected with a field-level
  validation error and the previously stored settings are unchanged.
- [ ] **AC7 — Save then retrieve round-trips.** Given valid settings are saved for a
  shop, when retrieved, then the stored values are returned exactly, scoped to that shop.
- [ ] **AC8 — Text template substitution.** The `{inventory}` placeholder is replaced
  with the actual inventory count; text without the placeholder renders verbatim.
- [ ] **AC9 — Admin states.** The Admin page shows a loading state while fetching, an
  error state on failure with a retry path, a live preview, and success feedback on save.

## Edge cases

- `inventory = 0` with `threshold >= 0` → badge renders ("Only 0 left") — sold-out is
  still "<= threshold". (Merchant can phrase the text accordingly.)
- `inventory = threshold` → inclusive (renders). See AC2.
- Negative inventory (bad upstream data) → treated as `0` defensively, never throws.
- `threshold = 0` → only renders when inventory is `0`.
- Text without `{inventory}` → rendered verbatim (AC8).
- Whitespace-only text → invalid (AC6).
- Unknown icon value coming from storage → treated as `none` at render, never throws.

## Architecture notes

- The **badge decision** (threshold comparison + text substitution) lives in the
  **domain layer** (`src/domain/`), pure and framework-agnostic, so it can be unit
  tested exhaustively and reused by both the backend and (conceptually) the
  storefront. See [ADR-0004](../.ai/decisions/0004-badge-decision-in-domain-layer.md).
- Backend follows Controller → Service → Repository → Persistence
  ([backend standards](../.ai/standards/backend.md)). Business logic is in the
  service/domain, never in the controller; the repository only touches storage.
- Persistence is abstracted behind a `SettingsRepository` interface; the MVP ships an
  in-memory implementation, swappable for a real DB without touching callers
  ([ADR-0003](../.ai/decisions/0003-settings-persistence.md)).
- Frontend isolates form state in a pure reducer (`web/app/settingsForm.ts`) so the
  four UI states and validation are unit-testable independently of Polaris/React.

## Risks & assumptions

- **Assumption:** the storefront can obtain the current product/variant inventory via
  Liquid (`product.selected_or_first_available_variant.inventory_quantity`). The Theme
  Extension mirrors the domain decision in Liquid for the MVP.
- **Risk:** Liquid logic could drift from the TS domain logic. Mitigation: keep the
  Liquid block trivial and the rules documented in one place (this spec); a future
  improvement is to render server-side via an App Proxy to share one implementation.
- **Assumption:** one settings record per shop is sufficient for the MVP.

## Open questions

None blocking. Resolved during Discovery; remaining items are listed under Out of scope
and Future improvements.
