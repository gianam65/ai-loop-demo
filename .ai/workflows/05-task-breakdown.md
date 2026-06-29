# Stage 5 — Task Breakdown

**Purpose:** Convert the spec into small, ordered, independently verifiable
units. Small iterations are the unit of safe delivery.

## Rules

- Each task should be **S or XS** after breakdown. If a task is still M+, split it.
- Each task carries its own **Priority (A/B/C)** and **Complexity (XS–XL)**.
- Order tasks so each leaves the system green (tests pass) when complete.
- A task should map to one coherent commit.
- Prefer a vertical slice (thin end-to-end) over horizontal layers when possible.

## For each task capture

- Title and one-line goal.
- Priority · Complexity.
- The acceptance criteria it advances.
- Dependencies / blockers.
- The tests that will prove it.

Use the [Task template](../templates/task.md).

## Approval rule

Any **Priority-C** task is parked until a human approves the decision (Stage 6).
Do not pull a C task into implementation without recorded approval.

## Exit gate

- [ ] Tasks are small, ordered, and classified.
- [ ] Dependencies and blockers documented.
- [ ] Each task ties back to acceptance criteria.

→ Next: [Decision](06-decision.md)
