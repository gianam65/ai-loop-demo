# Review Checklist

For self-review (Reviewer persona) and peer review.

## Correctness
- [ ] Does what the spec requires; acceptance criteria met.
- [ ] Edge cases and failure modes handled.
- [ ] Errors handled meaningfully; nothing swallowed.

## Design & consistency
- [ ] Reuses existing code; **no duplicated logic**.
- [ ] Follows architecture boundaries and conventions.
- [ ] No unnecessary abstraction.
- [ ] Diff is focused — no unrelated changes.

## Readability
- [ ] Clear names; small, single-purpose functions.
- [ ] Non-obvious *why* is documented.
- [ ] No dead code, no leftover debugging/logging.

## Tests
- [ ] Tests exist for new behavior and edge cases.
- [ ] Tests assert behavior, not internals.
- [ ] No weakened, skipped, or deleted tests.

## Cross-cutting
- [ ] [Security](security.md) considerations checked.
- [ ] [Performance](performance.md) considerations checked.
- [ ] Docs updated.
