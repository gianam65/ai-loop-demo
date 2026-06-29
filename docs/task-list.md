# Task List — Inventory Badge MVP

Derived from the [feature spec](feature-spec.md). Each task is small, ordered, and
classified `Priority-Complexity`. Tasks are pulled top-to-bottom; each leaves the
suite green. No Priority-C tasks exist (no decision-required work remains — the
decisions are recorded as ADRs 0001–0004).

| # | Task | Class | Advances | Status |
|---|------|-------|----------|--------|
| T1 | Repository initialization (.ai OS, toolchain, configs) | A-XS | infra | ✅ Done |
| T2 | Shared types + icon allow-list (`src/shared`) | A-XS | AC1–AC8 | ✅ Done |
| T3 | Settings validation (`src/domain/settings.ts`) | A-S | AC6, AC8 | ✅ Done |
| T4 | Badge decision logic (`src/domain/badge.ts`) | B-M | AC1–AC5, AC8 | ✅ Done |
| T5 | In-memory repository (`src/backend/repositories`) | A-S | AC5, AC7 | ✅ Done |
| T6 | Settings service (`src/backend/services`) | B-M | AC5–AC7 | ✅ Done |
| T7 | Settings controller (`src/backend/controllers`) | A-S | AC6, AC7 | ✅ Done |
| T8 | Admin form reducer (`web/app/settingsForm.ts`) | B-M | AC9 | ✅ Done |
| T9 | Polaris Admin route (`web/app/routes`) | A-S | AC9 | ✅ Done |
| T10 | Theme App Extension (Liquid block) | A-S | AC1–AC4, AC8 | ✅ Done |
| T11 | Integration test (controller ↔ service ↔ repo ↔ domain) | B-M | AC1–AC7 | ✅ Done |
| T12 | Docs, quality gates, PR | A-S | all | ✅ Done |

## Definition of Ready (met before starting)

- Requirements understood ✔ · Acceptance criteria exist ✔ · Dependencies
  identified ✔ · Blockers documented ✔ (none blocking).

See the live [PR description](pr.md) for the Definition of Done checklist and gate results.
