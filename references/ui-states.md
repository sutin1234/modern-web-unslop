# UI States

## Goal

Every asynchronous or data-driven surface should have a deliberate state for
each phase of its lifecycle. Users should never see a blank screen, an endless
spinner, or a success that silently failed.

## First rule: design states before the happy path

List the states a surface can enter, then design the transitions. The happy path
is one state among many; the others decide whether the product feels reliable.

## State matrix

| State | What the user needs |
|---|---|
| Idle | A clear starting point and primary action |
| Loading | What is loading, and whether the rest of the page is usable |
| Empty | Why it is empty and what to do next |
| Success | Confirmation that the action took effect, and what happens next |
| Error | Cause, scope, and a recovery path |
| Offline or slow | Honest status, retry, and no data loss |
| Partial or stale | Which data is current, which is not, and when it was updated |
| Disabled or pending | Why the control is unavailable and when it will be available |

## Loading

- Use a skeleton only when the final layout is known; otherwise use a status
  message.
- Reserve space to avoid layout shift.
- Keep navigation and already-loaded content usable.
- Use one clear loading signal per region; do not stack spinners.
- For long operations, show progress and say what is happening.
- Do not show an empty state while data is still loading.

## Empty

- Distinguish first use, no results, cleared filters, and permission-limited
  views.
- Explain the reason and offer the primary action.
- Keep the layout stable; do not replace the page with a marketing panel.
- For no results, offer a way to clear or change the search.
- For permission-limited views, say what access is missing and who can grant
  it.

## Errors

- Separate validation, not-found, permission, conflict, rate-limit, network,
  and server errors.
- Scope the error to what failed; do not blank the whole page when one region
  failed.
- Preserve user input and state.
- Offer retry when the operation is safe to retry.
- Show a correlation id for unexpected server errors, not a stack trace.
- Do not report success while a background retry is still pending.

## Offline and slow networks

- Detect offline state and say so; queue or disable actions that require the
  network.
- Do not lose drafts or in-progress input.
- Show last-known data with a timestamp when appropriate.
- Retry with backoff and give the user control.
- Avoid optimistic success for irreversible actions.

## Partial and stale data

- Label stale data and its age.
- Distinguish cached results from fresh results.
- Offer refresh without discarding the current view.
- Do not silently merge conflicting server data.

## Pending and disabled controls

- Explain why a control is disabled and what enables it.
- Keep pending state short and visible; disable only during the in-flight
  request.
- Prevent duplicate actions on the server, not just in the UI.
- Return focus and announce completion for keyboard and screen-reader users.

## Accessibility

- Announce status changes with a polite live region; reserve assertive
  announcements for errors that need immediate attention.
- Move focus to new content or the error summary when appropriate.
- Do not trap focus in a loading state.
- Convey state changes with text, not color alone.
- Keep controls reachable while the rest of the page updates.

## Anti-patterns

- A blank screen while loading.
- An infinite spinner with no status or timeout.
- An empty state that looks like broken content.
- An error toast that disappears, with no inline message.
- A full-page reload for a single failed region.
- Optimistic success for payments or destructive actions.
- Disabling controls without explanation.
- Showing stale data as if it were live.
- Retrying silently forever.

## Review checklist

- [ ] Every async surface has idle, loading, empty, success, and error states.
- [ ] Empty states distinguish first use, no results, and permission limits.
- [ ] Errors are scoped, explain recovery, and preserve user input.
- [ ] Offline, slow, and stale states are handled honestly.
- [ ] Pending controls explain why they are unavailable.
- [ ] Status changes are announced accessibly and not by color alone.
- [ ] Layout does not shift or blank unnecessarily between states.
- [ ] Retry and refresh are safe, visible, and bounded.
- [ ] No success is shown before the operation actually succeeds.
- [ ] States were exercised in the real UI, not only inferred from code.
