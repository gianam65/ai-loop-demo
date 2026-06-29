# Quality Gates

> **No commit, merge, or pull request may be created until every gate passes.**

## The gates

- [ ] ✓ **Tests pass** — full suite green.
- [ ] ✓ **Lint passes** — zero errors.
- [ ] ✓ **Build succeeds**.
- [ ] ✓ **Static analysis passes** (if configured) — types, security, complexity.
- [ ] ✓ **Documentation updated** — reflects the shipped behavior.
- [ ] ✓ **Acceptance criteria satisfied** — each one verified.
- [ ] ✓ **No duplicated logic** — reuse over copy-paste.
- [ ] ✓ **Self review completed** — all five personas.

## If any gate fails

> **STOP. Fix. Run verification again.**

Do not:
- Comment out or skip a failing test.
- Disable a lint rule to pass.
- Mark a gate green from belief instead of observed output.

A gate is green only when you have **seen** it pass. Evidence before assertion.
