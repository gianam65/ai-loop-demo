# Test Design — Inventory Badge

Tests are written **before** implementation (TDD). Each acceptance criterion from
the [spec](feature-spec.md) maps to one or more named tests. Lowest level that
proves the behavior is preferred.

## Domain — `src/domain/badge.test.ts` (unit)

| Test | Proves |
|------|--------|
| renders when inventory below threshold (`3 <= 5`) → `"Only 3 left"` | AC1, AC8 |
| renders when inventory equals threshold (`5 <= 5`) — inclusive | AC2 |
| hidden when inventory above threshold (`6 > 5`) | AC3 |
| hidden when settings disabled, regardless of inventory | AC4 |
| renders at inventory `0` when `threshold >= 0` | edge: sold-out |
| `threshold = 0` renders only at inventory `0`, hidden at `1` | edge: zero threshold |
| negative inventory normalized to `0`, never throws | edge: bad data |
| unknown stored icon normalized to `none`, never throws | edge: bad data |
| text without `{inventory}` rendered verbatim | AC8 |
| result carries configured color and icon through | AC1 |

## Domain — `src/domain/settings.test.ts` (unit)

| Test | Proves |
|------|--------|
| accepts a fully valid settings payload | AC6 (positive) |
| rejects negative threshold | AC6 |
| rejects non-integer threshold | AC6 |
| rejects empty / whitespace-only text | AC6 |
| rejects malformed color (not `#RGB`/`#RRGGBB`) | AC6 |
| rejects unknown icon | AC6 |
| rejects non-boolean enabled | AC6 |
| returns all field errors at once (not just the first) | AC6 quality |
| `defaultSettings()` is itself valid and disabled | AC5 |

## Backend — `src/backend/repositories/inMemorySettingsRepository.test.ts` (unit)

| Test | Proves |
|------|--------|
| `get` for unknown shop returns `null` | AC5 |
| `save` then `get` round-trips the exact values | AC7 |
| settings are isolated per shop | AC7 |
| `save` stores a copy (caller mutation does not leak in) | robustness |

## Backend — `src/backend/services/settingsService.test.ts` (unit)

| Test | Proves |
|------|--------|
| `getSettings` returns defaults when nothing stored | AC5 |
| `getSettings` returns stored settings when present | AC7 |
| `saveSettings` persists valid settings and returns them | AC7 |
| `saveSettings` rejects invalid settings with validation errors | AC6 |
| `saveSettings` does not overwrite on validation failure | AC6 |
| `previewBadge` delegates to the domain decision | AC1–AC4 |

## Backend — `src/backend/controllers/settingsController.test.ts` (unit)

| Test | Proves |
|------|--------|
| `handleGet` returns `200` + settings | AC7 |
| `handleSave` with valid body returns `200` + saved settings | AC7 |
| `handleSave` with invalid body returns `422` + field errors | AC6 |
| `handleSave` with malformed JSON shape returns `400` | AC6 |
| controller contains no business logic (delegates to service) | architecture |

## Backend — `src/backend/settings.integration.test.ts` (integration)

| Test | Proves |
|------|--------|
| save → get round-trip through controller→service→repo→domain | AC1–AC7 |
| preview reflects saved threshold across the full stack | AC1–AC3 |

## Frontend — `web/app/settingsForm.test.ts` (unit)

| Test | Proves |
|------|--------|
| initial state is `loading` | AC9 |
| `loaded` transitions to `idle` with fetched values | AC9 |
| `loadFailed` transitions to `error` (retryable) | AC9 |
| editing a field updates value and clears its error | AC9 |
| `save` with invalid fields transitions to `error` with field errors | AC6, AC9 |
| `saveSucceeded` transitions to `saved` (success feedback) | AC9 |
| `selectPreviewInventory` recomputes the preview via the domain | AC9 |

## Frontend — `web/app/SettingsPage.test.tsx` (component, jsdom)

| Test | Proves |
|------|--------|
| renders a loading indicator in the loading state | AC9 |
| renders an error banner with a retry button in the error state | AC9 |
| renders the form and a live preview in the idle state | AC9 |

Total: every AC (AC1–AC9) is covered by at least one test, plus edge cases.
