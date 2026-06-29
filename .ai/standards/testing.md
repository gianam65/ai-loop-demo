# Testing Standards

How we prove behavior. Tests are written first (see [TDD](../workflows/09-tdd.md))
and derived from acceptance criteria (see [Test Design](../workflows/08-test-design.md)).

## The pyramid

Prefer the lowest level that proves the behavior:

```
        /\        E2E        few — critical user journeys only
       /  \
      /----\      Integration  some — across real boundaries (db, queue, api)
     /      \
    /--------\    Unit          many — fast, pure, the default
```

## What every feature must cover

- **Happy path** — normal input meets the criterion.
- **Boundaries** — at, just below, just above thresholds; empty and max.
- **Failure modes** — invalid input, missing config, denied permission, downstream failure.
- **Regression guards** — previously fixed bugs stay fixed.

## Qualities of a good test

- **Deterministic** — no flakiness; control time, randomness, and network.
- **Isolated** — independent of order and of other tests' state.
- **Behavioral** — asserts observable behavior, not internal implementation detail.
- **Readable** — arrange / act / assert; the name states the expected behavior.
- **Fast** — slow tests don't get run; push logic down the pyramid.

## Rules

- **Tests first.** Production code exists to make a failing test pass.
- **Confirm red before green.** A test that has never failed is not trusted.
- **Never weaken a test** to pass: don't loosen assertions, delete cases, or
  over-mock. Fix the code, or fix the test deliberately with a recorded reason.
- **Mock only what you must** — external boundaries, not the code under test.
- Keep the suite green between tasks.

## Review smells

- Test written after the code, asserting whatever it happened to do.
- Assertions on private internals that break on harmless refactors.
- `skip`/commented tests left in the tree.
- A criterion from the spec with no corresponding test.

See also: [TDD workflow](../workflows/09-tdd.md) · [Test Design](../workflows/08-test-design.md).
