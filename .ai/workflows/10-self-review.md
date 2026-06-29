# Stage 10 — Self Review (Continuous Self Review)

**Purpose:** Before handing work off, review it through five independent
personas. Each persona reads the *same* diff with a *different* mandate. Do not
collapse them into one pass — the value is in the change of lens.

Run them in order. A later persona may send work back to an earlier one.

```
Engineer → Reviewer → Architect → QA → Release Manager
```

## 1. Engineer
Does it work and is it clean? Correctness, readability, naming, error handling,
no dead code, no leftover debugging. Tests are meaningful.
→ Prompt: [`prompts/developer.md`](../prompts/developer.md)

## 2. Reviewer
Would I approve this PR? Diff is minimal and focused, no unrelated changes, no
duplicated logic, follows conventions, edge cases covered.
→ Prompt: [`prompts/reviewer.md`](../prompts/reviewer.md) · [Review checklist](../checklists/review.md)

## 3. Architect
Does it fit the system? Respects layers and boundaries, reuses existing code,
introduces no needless abstraction, consistent with ADRs, no architectural drift.
→ Prompt: [`prompts/architect.md`](../prompts/architect.md)

## 4. QA
Does it satisfy the spec? Every acceptance criterion exercised, failure modes
handled, security and performance checklists considered.
→ Prompt: [`prompts/qa.md`](../prompts/qa.md) · [QA checklist](../checklists/qa.md)

## 5. Release Manager
Is it safe to ship? Quality gates green, docs updated, rollback path exists,
tech debt recorded, no surprises for operators.
→ Prompt: [`prompts/release-manager.md`](../prompts/release-manager.md) · [Release checklist](../checklists/release.md)

## Exit gate

- [ ] All five personas evaluated independently.
- [ ] Findings addressed or recorded as [tech debt](../templates/technical-debt.md).

→ Next: [QA](11-qa.md)
