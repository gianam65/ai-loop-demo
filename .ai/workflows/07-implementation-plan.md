# Stage 7 — Implementation Plan

**Purpose:** Decide *how* before doing. A short plan prevents thrashing and
makes self-review and QA objective.

## The plan states

- **Ordered steps** — the sequence of changes, each leaving tests green.
- **Files / modules touched** — and which existing code is reused.
- **New code vs. reuse** — name the components you will compose instead of rebuild.
- **Risks** — what could break; blast radius.
- **Rollout / rollback** — flags, migrations, backfills, how to undo.
- **Test plan pointer** — links to the [Test Design](08-test-design.md).

## Rules

- Reuse first. If you are about to write logic that exists, stop and compose.
- Keep increments small — one step ≈ one commit ≈ one green test run.
- No speculative abstraction. Build for the current spec, not an imagined future.
- Migrations and irreversible steps get an explicit rollback note.

## Exit gate

- [ ] Steps are ordered and small.
- [ ] Reuse identified; no planned duplication.
- [ ] Risks and rollback documented.

→ Next: [Test Design](08-test-design.md)
