# ADR 0001: Record architecture decisions

- **Status:** Accepted
- **Date:** 2026-06-29
- **Deciders:** Founding engineer

## Context

This repository is driven by AI agents and humans across many sessions. Without
a durable record of *why* the system is shaped the way it is, agents relitigate
settled choices, drift from established patterns, and reintroduce rejected ideas.
Memory does not persist between sessions; written decisions do.

## Options considered

1. **No formal record** — rely on code, commit messages, and memory. Cheap, but
   reasoning is lost and decisions get silently reversed.
2. **A single growing decisions doc** — one file. Simple, but becomes an
   unscannable monolith and loses per-decision status/history.
3. **One ADR per decision (this)** — numbered, immutable, superseded rather than
   edited. Slightly more ceremony, durable reasoning.

## Decision

Use lightweight ADRs, one file per decision, in `.ai/decisions/`, indexed in the
README. Decisions are immutable once Accepted; a changed decision is captured by
a new ADR that supersedes the old one.

## Consequences

- **Positive:** future agents inherit reasoning, not just outcomes; settled
  choices stay settled; changes are auditable.
- **Trade-offs:** a small authoring step per significant decision.
- **Follow-ups:** the [Decision stage](../workflows/06-decision.md) and Architect
  persona enforce ADR creation for significant/Priority-C changes.

## Compliance

The Decision workflow stage and the Architect self-review persona require an ADR
for any significant or Priority-C change before implementation proceeds.
