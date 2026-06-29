# QA & Self-Review — Inventory Badge MVP

Date: 2026-06-29

## 1. Quality gate results (evidence)

All gates run from the repo root; outputs observed, not assumed.

| Gate | Command | Result |
|------|---------|--------|
| Tests | `npm test` | ✅ 8 files, **62 tests passed** |
| Lint | `npm run lint` | ✅ exit 0, 0 problems |
| Typecheck | `npm run typecheck` (`tsc --noEmit`, strict) | ✅ exit 0 |
| Build | `npm run build` (`tsc -p tsconfig.build.json`) | ✅ exit 0, emits `dist/` d.ts |

> The Shopify app shell (`web/app/routes/**`) and the Theme Extension Liquid run
> only inside the Shopify CLI + a dev store and are out of the automated gates by
> design (documented in `docs/architecture.md`). Their logic mirrors the gated,
> tested domain (ADR-0004).

## 2. Acceptance criteria verification

| AC | Description | Verified by |
|----|-------------|-------------|
| AC1 | Below threshold renders with text/color/icon | `badge.test.ts` (below-threshold), integration |
| AC2 | Equal to threshold renders (inclusive) | `badge.test.ts` (equals), integration |
| AC3 | Above threshold renders nothing | `badge.test.ts` (above), integration |
| AC4 | Disabled renders nothing | `badge.test.ts` (disabled) |
| AC5 | Missing config safe (defaults, no throw) | `settingsService.test.ts`, `inMemory…test.ts` |
| AC6 | Invalid config rejected, prior settings intact | `settings.test.ts`, `settingsService.test.ts`, `settingsController.test.ts`, integration |
| AC7 | Save → retrieve round-trips, per-shop | repo/service/controller/integration tests |
| AC8 | `{inventory}` substitution; verbatim otherwise | `badge.test.ts` (renderText, verbatim) |
| AC9 | Admin loading/error/preview/success states | `settingsForm.test.ts`, `SettingsPage.test.tsx` |

Every AC has at least one passing automated test. Edge cases (inventory 0,
threshold 0, negative inventory, unknown icon, whitespace text) are covered in
`badge.test.ts` / `settings.test.ts`.

## 3. Five-persona self-review

**Engineer** — Code is minimal and readable; TDD followed (test → red → green) for
every module; no dead code or stray logging; errors handled (load/save failures →
retryable state; defensive normalization in the domain). ✅

**Reviewer** — Diff is focused; no duplicated logic (the badge rule has one home,
`decideBadge`, reused by service, preview reducer, and mirrored intentionally in
Liquid per ADR-0004); conventions consistent; `no-explicit-any` enforced and clean. ✅

**Architect** — Layering respected: Controller → Service → Repository → domain;
controllers hold no business logic; repository only touches storage; persistence
behind an interface (ADR-0003). No unnecessary abstraction. ✅

**QA** — All ACs exercised with evidence (section 2); unhappy paths (invalid input
→ 422, missing shop → 400, missing config → defaults) covered; the four UI states
asserted in component tests. ✅

**Release Manager** — All quality gates green; docs updated (README, architecture,
ADRs, implementation notes); rollback is trivial (no migrations; in-memory store);
known limitations and deferred work recorded as tech debt / future improvements. ✅

## 4. Findings & follow-ups

- **Durability (known/accepted):** in-memory storage resets on restart — by design
  for the MVP (ADR-0003); tracked in `future-improvements.md`.
- **Liquid/TS duplication (known/accepted):** the storefront re-expresses the
  decision rule in Liquid; mitigated by keeping it trivial, with App-Proxy
  unification listed as a future improvement (ADR-0004).
- No blocking defects found.
