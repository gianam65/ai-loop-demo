# Stage 13 — Update Documentation (Documentation Driven Development)

**Purpose:** The implementation is **not done** until the documentation reflects
reality. Code without current docs is a future bug.

## Update, as applicable

- **Feature specification** — mark criteria delivered; note any agreed scope changes.
- **ADRs** — record decisions made during implementation; supersede any that changed.
- **Project docs** ([`docs/`](../docs/README.md)) — architecture, glossary, onboarding,
  runbooks affected by the change.
- **Release notes** — user-facing changes ([template](../templates/release-notes.md)).
- **Implementation notes** — non-obvious "why" for future maintainers ([template](../templates/implementation-notes.md)).
- **Technical debt** — anything deferred ([template](../templates/technical-debt.md)).
- **README / setup** — if commands, env vars, or dependencies changed.

## Rule

If a reviewer would have to read the diff to understand the change, the docs are
incomplete. Document the *why*, not just the *what*.

## Exit gate

- [ ] All affected docs updated to reflect the shipped behavior.
- [ ] Release notes drafted for user-facing changes.
- [ ] Deferred work recorded as tech debt.

→ Next: [Ready for Release](14-ready-for-release.md)
