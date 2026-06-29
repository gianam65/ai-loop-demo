# Engineering Workflow

This is the single path every task follows — a bug fix, a feature, a refactor.
Stages are gates, not suggestions. You may move fast through light stages, but
you may **not skip** a stage.

```
REQUEST
  ↓
DISCOVER            understand the ask; classify priority & complexity
  ↓
BUILD CONTEXT       load architecture, specs, decisions, existing code & tests
  ↓
RESEARCH            investigate unknowns, prior art, libraries, constraints
  ↓
SPECIFICATION       goal, scope, acceptance criteria  (Spec First)
  ↓
TASK BREAKDOWN      split into small, ordered, classified tasks
  ↓
DECISION            record any architectural choice as an ADR; get approval for Priority-C
  ↓
IMPLEMENTATION PLAN ordered steps, files touched, risks, rollout
  ↓
TEST DESIGN         enumerate tests proving the acceptance criteria
  ↓
TDD                 TEST → FAIL → CODE → PASS → NEXT TEST
  ↓
SELF REVIEW         Engineer → Reviewer → Architect → QA → Release Manager
  ↓
QA                  exercise acceptance criteria end-to-end
  ↓
RETROSPECTIVE       capture what to keep / change / record as tech debt
  ↓
UPDATE DOCUMENTATION   specs, ADRs, docs, release notes
  ↓
READY FOR RELEASE   all Quality Gates green
```

## Stage documents

| # | Stage | Document | Gate before exit |
|---|-------|----------|------------------|
| 1 | Discover | [`01-discover.md`](01-discover.md) | Request understood & classified |
| 2 | Build Context | [`02-context-engineering.md`](02-context-engineering.md) | Context sufficient (else STOP) |
| 3 | Research | [`03-research.md`](03-research.md) | Unknowns resolved or tracked |
| 4 | Specification | [`04-specification.md`](04-specification.md) | Goal + scope + acceptance criteria |
| 5 | Task Breakdown | [`05-task-breakdown.md`](05-task-breakdown.md) | Tasks small, ordered, classified |
| 6 | Decision | [`06-decision.md`](06-decision.md) | ADR written; Priority-C approved |
| 7 | Implementation Plan | [`07-implementation-plan.md`](07-implementation-plan.md) | Plan reviewed |
| 8 | Test Design | [`08-test-design.md`](08-test-design.md) | Tests enumerated |
| 9 | TDD | [`09-tdd.md`](09-tdd.md) | All tests green, none weakened |
| 10 | Self Review | [`10-self-review.md`](10-self-review.md) | All five personas pass |
| 11 | QA | [`11-qa.md`](11-qa.md) | Acceptance criteria satisfied |
| 12 | Retrospective | [`12-retrospective.md`](12-retrospective.md) | Learnings + tech debt recorded |
| 13 | Update Documentation | [`13-update-documentation.md`](13-update-documentation.md) | Docs reflect reality |
| 14 | Ready for Release | [`14-ready-for-release.md`](14-ready-for-release.md) | [Quality Gates](../checklists/quality-gates.md) green |

## Entry conditions

- Before a task **starts**: it must meet the [Definition of Ready](../checklists/definition-of-ready.md).
- Before a task is **done**: it must meet the [Definition of Done](../checklists/definition-of-done.md).

## STOP conditions

Halt the workflow and ask the human when:

- Requirements are ambiguous (Specification stage).
- Context is insufficient to proceed safely (Build Context stage).
- A **Priority-C** (decision-required) task lacks approval (Decision stage).
- A quality gate fails and the fix would change agreed scope or behavior.
