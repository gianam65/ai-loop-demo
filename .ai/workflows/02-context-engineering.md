# Stage 2 — Build Context (Context Engineering)

**Purpose:** Load enough of the system into working memory that your changes are
correct *and* consistent with what already exists. This is the most commonly
skipped stage and the most expensive to skip.

## Before writing any code, you must understand

- **Project structure** — where things live and why.
- **Architecture** — layers, boundaries, data flow. See [`standards/architecture.md`](../standards/architecture.md).
- **Specifications** — the agreed behavior for this and adjacent features.
- **Previous decisions** — read relevant [ADRs](../decisions/README.md). Do not relitigate settled choices.
- **Coding standards** — the conventions you must match.
- **Reusable components** — what already exists that you can compose. **Reuse before you build.**
- **Existing implementations** — similar code paths to stay consistent with.
- **Existing tests** — the behavior currently guaranteed; you must not break it.

## How to build context efficiently

1. Map the territory: read directory structure and entrypoints first.
2. Read the nearest existing implementation of something similar.
3. Read its tests — they encode the real contract.
4. Read ADRs that touch this area.
5. Note reusable utilities/components so you do not duplicate logic.

## The STOP rule

> If context is incomplete, **STOP**. Ask questions. Do not guess.

Guessing produces code that is plausible and wrong. A clarifying question is
cheaper than a wrong implementation plus its review, revert, and redo.

## Exit gate

- [ ] You can describe how this change fits the architecture.
- [ ] You have identified reusable code and existing tests in scope.
- [ ] No blocking unknowns remain (or they are explicitly routed to Research).

→ Next: [Research](03-research.md)
