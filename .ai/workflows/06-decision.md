# Stage 6 — Decision

**Purpose:** Make architectural and other significant choices *explicitly*,
record them, and get approval where required — so future agents inherit the
reasoning, not just the result.

## What counts as a decision

- A new dependency, service, or external integration.
- A change to architecture, data model, or a public contract/API.
- A security-relevant choice (auth, secrets, trust boundaries).
- Anything classified **Priority-C**.

## Process

1. Frame the decision: context, options, trade-offs.
2. Write an **ADR** using the [ADR template](../templates/adr.md); add it to [`decisions/`](../decisions/README.md).
3. For Priority-C: **request explicit human approval before implementing.**
4. Record the outcome (Accepted / Rejected / Superseded) and link it from the spec.

## Rules

- **Never implement a Priority-C task without approval.**
- Do not silently overturn an existing Accepted ADR — supersede it with a new ADR.
- One ADR = one decision. Keep them small and durable.

## Exit gate

- [ ] Each significant choice has an ADR.
- [ ] Priority-C work is approved (or still parked).
- [ ] Spec links to the relevant ADRs.

→ Next: [Implementation Plan](07-implementation-plan.md)
