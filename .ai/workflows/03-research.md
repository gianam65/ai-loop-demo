# Stage 3 — Research

**Purpose:** Resolve the unknowns surfaced in Discover/Context before they
become rework. Research is time-boxed: investigate, decide, move on.

## Investigate

- **Prior art** in this repo — has this problem been solved before?
- **External libraries / APIs** — capabilities, constraints, licensing, maintenance.
- **Constraints** — performance budgets, platform limits, security requirements.
- **Trade-offs** — competing approaches and their costs.

## Output

A short research note (inline in the spec, or its own doc for L/XL tasks):

- Options considered.
- Recommendation with rationale.
- Anything that must become a **DECISION** (route to ADR).
- Residual risks.

## Rules

- Prefer existing repo patterns over novel external dependencies.
- A new dependency is a decision — justify it and consider an ADR.
- If research reveals the task is actually Priority-C, reclassify and stop for approval.

## Exit gate

- [ ] Key unknowns resolved or explicitly accepted as risks.
- [ ] Recommended approach identified.
- [ ] Any architectural choice routed to [Decision](06-decision.md).

→ Next: [Specification](04-specification.md)
