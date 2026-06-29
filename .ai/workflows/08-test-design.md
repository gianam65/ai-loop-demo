# Stage 8 — Test Design

**Purpose:** Enumerate the tests that prove the acceptance criteria *before*
writing code. Test design turns the spec into executable expectations.

## Derive tests from acceptance criteria

For each acceptance criterion, list the tests that prove it:

- **Happy path** — the criterion is met under normal input.
- **Edge cases** — boundaries, empty, max, concurrency, ordering.
- **Failure modes** — invalid input, missing permission, downstream failure.
- **Regression guards** — behavior that must not break.

## Levels (pick the lowest that proves the behavior)

- **Unit** — pure logic, fast, the default.
- **Integration** — across boundaries (db, queue, service).
- **End-to-end** — user-visible flows for critical paths only.

See [`standards/testing.md`](../standards/testing.md) for the testing pyramid and conventions.

## Output

A checklist of named tests mapped to criteria, e.g.

- `AC1 → test: rejects login with unknown email (generic error)`
- `AC1 → test: creates session and redirects on valid credentials`
- `AC2 → test: rate-limits after N failed attempts`

## Exit gate

- [ ] Every acceptance criterion has at least one test.
- [ ] Edge cases and failure modes covered.
- [ ] Test level chosen deliberately per case.

→ Next: [TDD](09-tdd.md)
