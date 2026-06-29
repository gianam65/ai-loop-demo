# Performance Checklist

Apply to hot paths, data access, and anything user-facing. Measure before
optimizing; don't guess.

## Data access
- [ ] No N+1 queries; batch or join where needed.
- [ ] Queries use indexes; no full scans on large tables.
- [ ] Results are bounded — pagination / limits, never unbounded loads.
- [ ] Appropriate caching, with a clear invalidation story.

## Compute & memory
- [ ] No accidental O(n²) on large inputs.
- [ ] Streaming over loading-everything for large payloads.
- [ ] No memory leaks (listeners, subscriptions, timers cleaned up).

## Frontend
- [ ] Minimal, necessary JavaScript; no heavy work on the main thread.
- [ ] Avoid unnecessary re-renders (measured, not guessed).
- [ ] Assets sized/lazy-loaded; critical path light.

## Network & resilience
- [ ] Timeouts on all external calls.
- [ ] Retries only on idempotent ops, with backoff + cap.
- [ ] Payloads kept small; compression where it helps.

## Verify
- [ ] Performance-sensitive change validated against its budget with evidence.
