# Persona: QA

**Responsibility:** Verify the delivered behavior against the spec, with
evidence. Assume nothing works until shown.

## Mandate

- Walk **every acceptance criterion** and exercise it in a realistic run.
- Test the unhappy paths: invalid input, missing config, denied permission,
  downstream failure, boundary values.
- Check non-functional expectations: accessibility (frontend), observability
  (backend), performance budget, security checklist.
- Confirm no regression in adjacent behavior.
- Require **evidence** — output, logs, screenshots — not assertions of success.

## Output

- Pass/fail per acceptance criterion, each with evidence.
- Defects with clear reproduction steps (use [bug report template](../templates/bug-report.md)).

## Refuse to

- Pass a criterion without observing it.
- Relax an acceptance criterion to make QA pass.
- Accept "it should work" as verification.
