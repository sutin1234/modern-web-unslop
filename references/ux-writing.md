# UX Writing

## Goal

Make the interface understandable at the moment of use. Copy is part of the UI:
labels, errors, empty states, and confirmations decide whether users can finish
a task without guessing.

## First rule: write for the task, not for the brand

Every string should help the user do something or understand what happened. If
a sentence only decorates the screen, remove it. Prefer plain, specific
language over clever or promotional wording.

## Labels and actions

- Name the action and its object: "Save changes", "Send invoice", "Delete
  project".
- Avoid vague controls such as "Submit", "Continue", or "OK" when a specific
  verb is possible.
- Keep one term per concept. Do not alternate "sign in", "log in", and
  "authenticate".
- Use the user's domain language, not internal names, database fields, or
  implementation terms.
- Mark optional fields explicitly; do not mark everything as required by
  default.
- Keep labels visible. Placeholders are examples, not labels.
- Follow the project's casing convention rather than mixing sentence case and
  title case in the same flow.

## Errors

- Say what happened, why, and what to do next.
- Put the message next to the field and repeat it in a summary when the form is
  long.
- Avoid blame: "Enter a date after today", not "You entered an invalid date".
- Do not expose codes, stack traces, or internal identifiers as the only
  message.
- Preserve the user's input and make retry obvious.
- Do not use humor, exclamation marks, or "Oops" for failures.
- Distinguish validation errors from system, network, and permission failures.

## Empty states

- Explain why the area is empty and what will fill it.
- Offer the primary next action instead of a dead end.
- Distinguish first use ("No projects yet — create your first") from no results
  ("No projects match these filters — clear filters").
- Keep the explanation short. Do not market inside an empty state.
- If data is still loading, show loading rather than an empty state.

## Success and confirmation

- State what changed and what happens next.
- Prefer a specific confirmation ("Invoice sent to anna@example.com") over
  "Success!".
- For destructive actions, name the object and consequence in the confirmation
  step.
- Do not require a toast to understand a critical result; keep the result in
  the page.
- Offer undo when the action is reversible.

## Loading and progress

- Say what is loading, especially when it takes more than a moment.
- Prefer honest progress over fake percentages.
- Avoid "Please wait..." when a specific status is available.
- Do not announce the same status repeatedly to assistive technology.

## Tone and inclusion

- Use plain language and short sentences.
- Avoid jargon, idioms, and culture-specific references that do not translate.
- Address the user consistently; do not switch between "you" and "the user".
- Do not make gendered or ability-based assumptions.
- Keep humor out of errors, security, billing, and health contexts.
- Write for translation: no string concatenation, no text embedded in images,
  and room for text expansion.

## Accessibility and localization

- Ensure messages are available to assistive technology, not only visually.
- Do not rely on color, icons, or position alone to convey meaning.
- Give icon-only controls an accessible name.
- Use live regions sparingly for status changes and avoid duplicate
  announcements.
- Format dates, numbers, currencies, and plurals with the platform's
  localization APIs instead of hardcoded patterns.
- Avoid abbreviations and units that do not translate.

## Anti-patterns

- "Oops! Something went wrong."
- "Welcome to our platform!" as the only empty state.
- "Submit", "Click here", or "Learn more" without an object.
- Error copy that only says "Invalid input".
- Success toasts that disappear before the user can read them.
- Marketing copy inside a task flow.
- Blaming the user or exposing internal error codes.
- Fake progress bars and indefinite spinners with no status.

## Review checklist

- [ ] Labels and buttons name the action and its object.
- [ ] One term is used per concept across the flow.
- [ ] Errors state cause and next step, and are associated with fields.
- [ ] Empty states explain why and offer a next action.
- [ ] Success messages state what changed.
- [ ] Critical results are not conveyed only by a toast.
- [ ] Copy is plain, translatable, and free of blame or humor in failures.
- [ ] Dates, numbers, plurals, and currencies use localization APIs.
- [ ] Icon-only controls have accessible names.
- [ ] Copy was checked in the real UI, not only in the source file.
