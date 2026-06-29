# Stage 4 — Specification (Specification First)

**Purpose:** Write down the behavior before building it. The spec is the
contract that tests verify and review judges against.

## No implementation may begin without

- **Goal** — the outcome and why it matters.
- **Scope** — what is in, and explicitly what is out.
- **Acceptance criteria** — observable, testable conditions of success.

If any of these is missing or ambiguous: **do not guess — ask for clarification.**

## Writing acceptance criteria

Use Given/When/Then or a checkable bullet list. Each criterion must be:

- **Observable** — verifiable from outside the implementation.
- **Testable** — a test can prove it true or false.
- **Unambiguous** — one reading only.

> Bad: "Login should be fast and secure."
> Good: "Given valid credentials, when the user submits the form, then a session
> is created and they land on `/dashboard` within 1s p95; invalid credentials
> return a generic error without revealing which field was wrong."

## Artifact

Use the [Feature Specification template](../templates/feature-specification.md).
Small tasks may keep the spec inline in the task; M+ tasks get their own spec file.

## Exit gate

- [ ] Goal, scope, and acceptance criteria written.
- [ ] Out-of-scope explicitly listed.
- [ ] No remaining ambiguity (else STOP and ask).

→ Next: [Task Breakdown](05-task-breakdown.md)
