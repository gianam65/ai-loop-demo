# Architecture Standards

Language- and framework-agnostic rules for keeping the system coherent as it
grows. These apply to every change.

## Principles

- **Reuse existing code first.** Before writing logic, search for it. Compose
  what exists instead of re-implementing it.
- **Avoid duplicate logic.** A rule should live in exactly one place. Duplication
  is a bug waiting for one copy to be updated.
- **Maintain consistent architecture.** New code follows the patterns already in
  the codebase. Consistency beats local cleverness.
- **Avoid unnecessary abstraction.** Do not add layers, interfaces, or
  generality for a future that the current spec does not require. Rule of three:
  abstract on the third real occurrence, not the first.
- **Keep iterations small.** Small, reversible changes over big-bang rewrites.

## Boundaries

- Define clear module boundaries; depend on contracts, not internals.
- Dependencies point inward: stable core, volatile edges. UI/IO/framework code
  depends on domain logic, never the reverse.
- No circular dependencies between modules.
- Cross a boundary only through its public interface.

## Change discipline

- Public contracts (APIs, schemas, events) are versioned and changed deliberately;
  breaking changes get an [ADR](../decisions/README.md).
- Significant structural choices are recorded as ADRs so they are not silently overturned.
- Prefer pure functions and explicit dependencies (inject, don't reach out) to keep
  units testable.

## Smells to reject in review

- A new utility that duplicates an existing one.
- An abstraction with a single implementation and no second caller in sight.
- A module reaching into another module's internals.
- Business logic leaking into UI, controllers, or framework glue.

See also: [Backend](backend.md) · [Frontend](frontend.md) · [Security](security.md) · [Testing](testing.md).
