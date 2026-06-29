# Backend Standards

Language-agnostic rules for services, APIs, jobs, and data access.

## Layered architecture

Keep a clear, one-directional flow:

```
Controller / Handler   (transport: parse, authn/z, shape response)
      ↓
Service / Use Case     (business logic, orchestration)
      ↓
Repository             (data access contract)
      ↓
Persistence            (db, cache, external store)
```

- **Business logic lives in the Service layer.** Not in controllers, not in repositories.
- **Controllers** only translate transport ↔ domain: validate input, call a use
  case, map the result to a response. No business rules.
- **Repositories** only access storage. No business rules, no transport concerns.
- Depend on interfaces between layers; inject implementations.

## Separation of concerns & boundaries

- Each layer depends only on the layer directly beneath it (via its contract).
- Domain types do not leak transport/persistence details (no ORM models in API responses).
- Cross-cutting concerns (auth, logging, tx) handled at boundaries, not sprinkled in logic.

## Validation

- Validate all input at the boundary; reject early with clear errors.
- Re-validate trust assumptions at the service layer for invariants.
- Never trust client-supplied IDs, roles, or amounts without checks.

## Error handling

- Distinguish expected (domain) errors from unexpected (bugs/outages).
- Return typed, meaningful errors; never swallow or stringify-and-lose.
- Fail closed on security-relevant paths.

## Logging & observability

- Structured logs with correlation/request IDs; no secrets or PII in logs.
- Emit metrics for key operations (latency, error rate, throughput).
- Make failures diagnosable from logs/metrics/traces alone.

## Reliability

- **Idempotency** — write endpoints and message handlers tolerate retries
  (idempotency keys / natural keys). Same request twice ≠ double effect.
- **Retry strategy** — retry only idempotent operations; use backoff + jitter;
  cap attempts; surface a clear terminal failure.
- **Performance awareness** — know the hot path; avoid N+1 queries; paginate;
  set timeouts; don't load unbounded data. Measure before optimizing.

## Review smells

- Logic in a controller or repository.
- An ORM/db model returned directly from an API.
- A write endpoint that double-applies on retry.
- Unbounded query / missing pagination / missing timeout.
- Secrets or PII in logs.

See also: [Architecture](architecture.md) · [Security](security.md) · [Testing](testing.md).
