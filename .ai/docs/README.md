# Project Documentation

Living documentation of the *product and system* (distinct from the engineering
*process* in the rest of `.ai/`). Updated in
[Stage 13](../workflows/13-update-documentation.md) — code without current docs
is treated as incomplete.

## Suggested contents

- **`architecture.md`** — system overview, components, data flow, boundaries.
  The map a new contributor reads first.
- **`glossary.md`** — domain terms and their precise meaning. One word, one meaning.
- **`onboarding.md`** — how to set up, build, test, and run locally.
- **`runbooks/`** — operational procedures (deploy, rollback, incident response).
- **`api/`** — public contracts (endpoints, events, schemas).

Create these as the project needs them. Keep each focused; link generously.

## Documentation rules

- Document the **why**, not just the what — the code already shows the what.
- Update docs in the same change that alters behavior, never "later."
- If a reviewer must read the diff to understand the change, the docs are incomplete.
