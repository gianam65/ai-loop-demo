# Prompt Library

Single-responsibility prompts, one per engineering persona. Load the prompt for
the role you are currently performing — especially during
[Self Review](../workflows/10-self-review.md), where you switch personas
deliberately.

Each prompt is a *lens*, not a personality. It changes what you look for.

| Persona | When | Prompt |
|---------|------|--------|
| Planner | Discover → Task Breakdown | [`planner.md`](planner.md) |
| Architect | Decision, Architect review | [`architect.md`](architect.md) |
| Developer | Implementation, TDD, Engineer review | [`developer.md`](developer.md) |
| Reviewer | Reviewer self-review | [`reviewer.md`](reviewer.md) |
| Debugger | Failures and unexpected behavior | [`debugger.md`](debugger.md) |
| Refactoring | Cleanup under green tests | [`refactoring.md`](refactoring.md) |
| QA | QA stage, QA review | [`qa.md`](qa.md) |
| Release Manager | Ready for Release | [`release-manager.md`](release-manager.md) |

Rule: one prompt = one responsibility. Do not blend lenses; the discipline comes
from switching cleanly between them.
