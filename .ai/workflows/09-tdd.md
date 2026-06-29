# Stage 9 — TDD (Test Driven Development)

**Purpose:** Implement by making one failing test pass at a time. The test is
written first and is never weakened to fit the code.

## The loop

```
TEST   write the next test from Test Design
  ↓
FAIL   run it; confirm it fails for the right reason (red)
  ↓
CODE   write the minimal implementation to pass it
  ↓
PASS   run it; confirm green; run the full suite
  ↓
NEXT TEST   refactor if needed (tests stay green), then repeat
```

## Rules

- **Tests first.** No production code without a failing test demanding it.
- **Confirm red before green.** A test that never failed proves nothing.
- **Minimal implementation.** Write the least code that passes; do not gold-plate.
- **Never weaken a test.** Do not loosen assertions, delete cases, or add
  unjustified mocks to force a pass. If a test is wrong, fix it deliberately and
  say why — that is itself a small decision.
- **Refactor under green.** Clean up only while all tests pass; reuse existing
  code, remove duplication introduced along the way.
- **Keep the suite green between tasks.** Never leave the tree red.

## Anti-patterns (reject these)

- Writing the implementation, then a test that happens to pass.
- Asserting on incidental details to make a test "pass."
- Commenting out or `skip`-ing a failing test to move on.

## Exit gate

- [ ] Every designed test exists and passes.
- [ ] No test was weakened, skipped, or deleted to pass.
- [ ] Full suite is green; no duplicated logic introduced.

→ Next: [Self Review](10-self-review.md)
