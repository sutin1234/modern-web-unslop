# Code Quality

## Goal

Make code easy to understand, change, and verify. Optimize for clear intent and
correct behavior rather than minimal line count or stylistic cleverness.

## Rules

- Prefer explicit names for domain concepts, state, and side effects.
- Keep functions focused; split them when doing so clarifies responsibilities.
- Avoid deeply nested conditionals when guard clauses or clear decomposition help.
- Keep data transformations predictable and side effects visible.
- Prefer immutable updates when they improve reasoning and fit the language.
- Remove unused code only after checking dynamic references, exports, and tooling.
- Avoid comments that merely narrate the next line. Explain constraints, rationale,
  invariants, and non-obvious trade-offs.
- Do not compress code into dense one-liners for aesthetics.
- Avoid boolean parameters when they make call sites ambiguous; use named options
  or distinct functions if that materially improves clarity.
- Handle rejected promises and exceptional paths intentionally.

## Boundaries

Validate and normalize data at boundaries:
- HTTP requests and responses.
- URL parameters and query strings.
- Environment variables.
- Files, databases, and third-party APIs.
- Browser storage and postMessage payloads.

Do not repeatedly validate already-trusted internal values without a reason.

## Error handling

- Preserve useful error context.
- Do not catch an error merely to log and rethrow it unchanged.
- Do not return success-shaped defaults after an unexpected failure.
- Use typed results or domain errors where they improve the calling contract.
- Show users actionable, non-sensitive messages; keep diagnostic details in logs.
- Never expose secrets, tokens, stack traces, or internal infrastructure details
  to untrusted clients.

## Review checklist

- [ ] Names communicate intent.
- [ ] Control flow is easy to follow.
- [ ] Side effects are visible and appropriately bounded.
- [ ] Input is validated at trust boundaries.
- [ ] Errors are handled without being hidden.
- [ ] No unnecessary duplication or abstraction.
- [ ] No unused imports, variables, or dependencies.
- [ ] Comments explain why, not obvious what.
