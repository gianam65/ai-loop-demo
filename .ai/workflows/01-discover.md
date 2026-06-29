# Stage 1 — Discover

**Purpose:** Understand what is actually being asked and size it. Cheap thinking
before expensive doing.

## Do

- Restate the request in your own words. Confirm you and the requester mean the same thing.
- Identify the *user-visible outcome*. Who benefits and how?
- Classify the task (see below).
- Surface obvious unknowns and risks for the Research stage.

## Task classification

Every task carries a **Priority** and a **Complexity**.

### Priority

| Code | Meaning | Rule |
|------|---------|------|
| **A** | Quick win | Implement directly through the workflow. |
| **B** | Core implementation | Full workflow; expect a spec and tests. |
| **C** | Decision required | **Never implement without explicit human approval.** Produce an ADR first. |

### Complexity

| Code | Rough size | Typical handling |
|------|-----------|------------------|
| **XS** | trivial, one spot | Light spec, 1–2 tests. |
| **S** | small, isolated | Standard workflow. |
| **M** | multi-file | Task breakdown required. |
| **L** | cross-cutting | Implementation plan + ADR likely. |
| **XL** | architectural | RFC first; split into multiple deliverables. |

Record the classification in the task/spec, e.g. `Priority: B · Complexity: M`.

## Exit gate

- [ ] Request restated and confirmed.
- [ ] Priority and Complexity assigned.
- [ ] Open questions captured for Research.

→ Next: [Build Context](02-context-engineering.md)
