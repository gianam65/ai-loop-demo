# Stage 14 — Ready for Release

**Purpose:** The final gate. Work is releasable only when every quality gate is
green and the [Definition of Done](../checklists/definition-of-done.md) is met.

## Quality gates (all must pass)

No commit, merge, or pull request may be created until **all** of these pass —
see [`checklists/quality-gates.md`](../checklists/quality-gates.md):

- ✓ Tests pass
- ✓ Lint passes
- ✓ Build succeeds
- ✓ Static analysis passes (if configured)
- ✓ Documentation updated
- ✓ Acceptance criteria satisfied
- ✓ No duplicated logic
- ✓ Self review completed

## If any gate fails

> **STOP. Fix. Run verification again.** Never push past a red gate.

## Ship

1. Confirm Definition of Done.
2. Open the PR using the [Pull Request template](../templates/pull-request.md).
3. Attach release notes for user-facing changes.

This is the end of the workflow. The next request starts again at
[Discover](01-discover.md).
