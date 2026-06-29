# Architecture Decision Records (ADRs)

Each significant decision is one immutable record. We don't edit a decision's
meaning after it's Accepted — we **supersede** it with a new ADR. This gives
future agents the *reasoning*, so settled choices aren't silently relitigated.

## How to add one

1. Copy [`../templates/adr.md`](../templates/adr.md).
2. Number it next in sequence: `NNNN-kebab-title.md`.
3. Fill context → options → decision → consequences.
4. Set status; for Priority-C, record human approval.
5. Add a row to the index below.

## When to write one

- New dependency, service, or integration.
- Change to architecture, data model, or a public contract.
- A security-relevant choice.
- Any Priority-C task.

## Index

| ADR | Title | Status | Date |
|-----|-------|--------|------|
| [0001](0001-record-architecture-decisions.md) | Record architecture decisions | Accepted | 2026-06-29 |
| [0002](0002-tech-stack.md) | Technology stack | Accepted | 2026-06-29 |
| [0003](0003-settings-persistence.md) | Settings persistence behind a repository interface | Accepted | 2026-06-29 |
| [0004](0004-badge-decision-in-domain-layer.md) | Badge decision lives in a pure domain layer | Accepted | 2026-06-29 |
