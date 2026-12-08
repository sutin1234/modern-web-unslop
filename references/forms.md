# Forms

## Goal

Build forms that work, are understandable, and fail safely with the least
machinery. Forms combine accessibility, validation, security, and state
management, so small omissions become user-facing defects.

## First rule: the HTML form is the contract

Start with a real `<form>`, a `method` and `action` or a framework action,
named controls, and a submit button. JavaScript may enhance submission, but it
must not be the only way the form can work. The server is the source of truth
for validation and authorization.

## Structure and semantics

- Give every control a persistent visible `<label>`; placeholders are examples,
  not labels.
- Use the native control for the job: `<input type="email">`,
  `<input type="number">`, `<select>`, `<textarea>`, radios, or checkboxes.
- Group related controls with `<fieldset>` and a `<legend>`.
- Mark required and optional states in text, not only with an asterisk or color.
- Set `autocomplete` tokens (`email`, `current-password`, `new-password`,
  `one-time-code`, `cc-number`, `postal-code`) and `inputmode` where it helps
  mobile input.
- Keep the submit control a real `<button type="submit">`. Do not submit on
  `keydown` or make a `<div>` behave like a button.
- Show field errors next to the field and connect them with
  `aria-describedby`; set `aria-invalid="true"` only when the field is invalid.
- For long forms, render an error summary after submit, link each item to its
  field, and move focus to the summary or the first invalid field.
- Keep help text visible and associated. Do not put essential instructions
  inside tooltips that keyboard and touch users cannot discover.

## Validation

- Validate on the server for every submission. Client validation is a UX
  shortcut, not a security control.
- Share one rule set between client and server where practical. Do not maintain
  several copies that disagree.
- Validate on submit first, then re-validate a field on blur or input after the
  user has attempted to submit. Do not shout at an empty field on first focus.
- Write messages that say what is wrong and how to fix it. Avoid "Invalid
  input".
- Preserve every user-entered value after a server error. Never clear the form.
- Report multiple errors together instead of revealing them one submit at a
  time.
- Accept only expected fields. Do not trust hidden inputs for prices, roles,
  ownership, or status.
- Handle unicode, whitespace, normalization, and length limits deliberately.
- Avoid blocking paste in password or email fields.

## Submission and states

- Make the pending state visible with a status message, and disable the control
  only while the request is in flight.
- Prevent duplicate submissions on the server with an idempotency key or a
  uniqueness constraint. Disabling the button is not enough.
- On success, navigate or show a confirmation that states what happened and
  what to do next.
- On failure, keep the data, explain the cause, and offer retry. Distinguish
  validation errors from network or server failures.
- Use optimistic UI only when the change is reversible and conflicts are
  handled.
- For file uploads, validate type and size on the server, show progress, allow
  cancellation, and never trust the client-provided MIME type.
- Disable submit for invalid input only when the invalid state is already
  explained. An unexplained disabled button is a dead end.

## Progressive enhancement

- A form that works without JavaScript is the baseline for sign-in, checkout,
  search, and other critical flows.
- Use the framework's native form path before adding a client-side handler:
  SvelteKit form actions, Next.js Server Actions or route handlers, Angular
  forms plus an HTTP endpoint, Vue with a server endpoint, or a plain
  `action` and `method`.
- Confirm the installed framework version before using an action or mutation
  API. Do not copy patterns from a different major version.
- Enhance with `fetch` only when it adds a real benefit such as inline
  validation or avoiding a full page reload. The server path must still work.

## Accessibility details

- Move focus to the first invalid field or the error summary after a failed
  submit. Do not leave focus on the submit button.
- Announce dynamic errors sparingly with `role="alert"` or a polite live region.
  Avoid announcing the same message twice.
- Keep a visible focus indicator, logical tab order, and no keyboard traps.
- Do not rely on color alone for errors or required state.
- Respect zoom and text spacing; forms must remain usable at 200% zoom.
- Provide alternatives for visual CAPTCHAs and avoid time limits, or allow
  extension.

## Security

- Protect state-changing submissions with the framework's CSRF mechanism and a
  same-site cookie policy.
- Rate-limit and add bot protection on the server for public forms.
- Never log passwords, tokens, full card numbers, or unnecessary personal data.
- Keep success and error messages from leaking secrets or enabling account
  enumeration. Balance security with a usable recovery path.
- Validate and normalize redirect targets after success. Never redirect to an
  arbitrary user-supplied URL.
- Apply authorization on the server for every object the form can address.

## Anti-patterns

- Placeholder used as the only label.
- Client-only validation, or a schema duplicated in several places.
- A disabled submit button with no explanation.
- Clearing the form after a validation error.
- Field errors shown only in a toast that disappears.
- Custom selects, date pickers, or file inputs with no keyboard support.
- Trusting hidden fields or client-reported prices and roles.
- Blocking paste or autofill in credential fields.
- Spinners without a status message and without an eventual error.

## Review checklist

- [ ] A real form submits with named controls and a working server path.
- [ ] Every control has a label, and required or optional state is explicit.
- [ ] Autocomplete and input types match the data being collected.
- [ ] Server validation is authoritative and client rules agree with it.
- [ ] Errors are associated with fields and summarized for long forms.
- [ ] User input survives validation, network, and server errors.
- [ ] Pending, success, and failure states are visible and distinguishable.
- [ ] Duplicate submission is prevented on the server.
- [ ] Keyboard, focus, zoom, and screen-reader behavior were checked or
      explicitly listed as untested.
- [ ] No secrets, tokens, or unnecessary personal data leak into errors or logs.