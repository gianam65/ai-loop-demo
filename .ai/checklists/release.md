# Release Checklist

The Release Manager's final gate before shipping.

## Gates
- [ ] All [Quality Gates](quality-gates.md) green (seen, not assumed).
- [ ] [Definition of Done](definition-of-done.md) met.

## Safety
- [ ] Rollback path exists (revert / flag / down-migration).
- [ ] Migrations are reversible and tested; data backfills safe.
- [ ] Feature flags default to safe state.

## Communication
- [ ] [Release notes](../templates/release-notes.md) written for user-facing changes.
- [ ] Breaking changes called out with upgrade steps.
- [ ] Operators informed of new config / secrets / scaling / alerts.

## Records
- [ ] Deferred work logged as [tech debt](../templates/technical-debt.md).
- [ ] ADRs and docs reflect what shipped.

## Decision
- [ ] **Go / No-Go** recorded. If No-Go: STOP, fix the blocking gate, re-verify.
