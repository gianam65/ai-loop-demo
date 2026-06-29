# Frontend Standards

Framework-agnostic rules for any UI (web, mobile, extension). Where a framework
is chosen (React, Vue, Svelte, Polaris…), these still apply.

## Every screen must handle four states

A view is incomplete unless it explicitly handles:

1. **Loading** — show progress; never a frozen blank.
2. **Empty** — meaningful zero-state with a next action, not a void.
3. **Error** — human-readable message + recovery path; never swallow errors.
4. **Success** — render data and give feedback on user actions.

## Accessibility (non-negotiable)

- Semantic elements; correct roles and labels.
- Keyboard operable; visible focus; logical tab order.
- Sufficient color contrast; never rely on color alone to convey meaning.
- Respect reduced-motion and user font-size preferences.
- Images/icons have text alternatives.

## Responsive & layout

- Mobile-first; layouts adapt fluidly, no horizontal scroll traps.
- Touch targets large enough; no hover-only interactions for critical actions.

## Typing & state

- **Strict typing** where the language supports it. No `any`/untyped escapes.
- **No duplicated state.** One source of truth; derive, don't copy.
- Keep state as local as possible; lift only when shared.
- Avoid unnecessary re-renders (stable references, memoize hot paths *when measured*).

## Components

- **Component composition** over inheritance and over giant components.
- **Reusable UI** — extract shared components; do not copy-paste markup.
- Presentational vs. container separation where it aids reuse and testing.
- Props are explicit and typed; no hidden globals.

## Internationalization

- No hard-coded user-facing strings; route through an i18n layer.
- Format dates, numbers, and currency per locale.
- Design for text expansion and RTL.

## Review smells

- A fourth state missing (usually empty or error).
- `any` or untyped props.
- Two components holding copies of the same state.
- Inline strings that should be translatable.

See also: [Architecture](architecture.md) · [Security](security.md) · [Testing](testing.md).
