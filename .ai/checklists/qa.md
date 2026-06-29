# QA Checklist

Verify the delivered behavior against the spec — with evidence.

## Acceptance
- [ ] Every acceptance criterion exercised in a realistic run.
- [ ] Evidence captured per criterion (output / logs / screenshots).

## Unhappy paths
- [ ] Invalid input handled gracefully.
- [ ] Missing / malformed configuration handled.
- [ ] Permission denied handled.
- [ ] Boundary values (at / just below / just above threshold).
- [ ] Downstream failure handled.

## Non-functional
- [ ] Frontend: loading, empty, error, success states all present.
- [ ] Accessibility basics (keyboard, labels, contrast).
- [ ] Backend: logs/metrics make a failure diagnosable.
- [ ] Performance within budget on the hot path.
- [ ] [Security checklist](security.md) considered.

## Regression
- [ ] Adjacent behavior still works.
- [ ] Defects logged with reproduction ([bug template](../templates/bug-report.md)).

> No criterion passes without being observed. "Should work" ≠ verified.
