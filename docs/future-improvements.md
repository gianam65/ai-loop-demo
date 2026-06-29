# Future Improvements — Inventory Badge

Deferred work, roughly by value. None of these are required for the MVP; they are
recorded so the shortcuts are deliberate, not forgotten.

## Persistence & reliability

- **Durable storage** (tech debt from ADR-0003). Replace
  `InMemorySettingsRepository` with a persistent `SettingsRepository`
  (e.g. Prisma + the app's session-storage database). One-line swap in
  `web/app/server/container.ts`. *Complexity: S.*
- **Optimistic concurrency** on save (last-write-wins today). *Complexity: S.*

## Single source of truth for the rule

- **Render via App Proxy** so the storefront calls the same `decideBadge`
  function instead of re-expressing it in Liquid (removes the ADR-0004 drift
  risk). *Complexity: M.*

## Product features (out of MVP scope)

- Multiple badges and a small rule engine (per-product/collection overrides).
- More badge states beyond low-stock (e.g. "New arrival" by published date,
  "Back in stock").
- Scheduling / time-boxed badges; A/B testing; click analytics.
- Billing plans via the Shopify Billing API.

## Quality & DX

- **Coverage gate** (`@vitest/coverage-v8`) with a threshold in CI.
- **CI pipeline** running the four gates on every PR.
- **Liquid/theme checks** (`shopify theme check`) for the extension.
- **i18n** for merchant-entered text and Admin strings.
- **Accessibility audit** of the rendered badge against real themes (contrast of
  the chosen color vs. background).
