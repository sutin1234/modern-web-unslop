# UI Verification Report

**Project:** [name]  
**Date:** [YYYY-MM-DD]  
**Scope:** [routes, components, or flows verified]  
**Environment:** [local / preview / CI] — [browser, version]  
**Viewport(s):** [e.g. 1280×800 desktop, 390×844 mobile]  
**Reviewer:** modern-web-unslop

## Executive summary

[One short paragraph: what was verified, the overall result, and the highest-risk
gap. State clearly whether the UI flow works, partially works, or was not
verified.]

## Result

**Overall:** Passed / Failed / Partially verified / Not run

[If not run, state the concrete reason: Playwright missing, server unavailable,
missing credentials, or out-of-scope environment.]

## Flows verified

| # | Flow / acceptance criterion | Steps executed | Expected result | Actual result | Status |
|---:|---|---|---|---|---|
| 1 | [e.g. create item] | [navigate, fill, submit] | [row appears] | [row appeared] | Passed |
| 2 | [e.g. validation error] | [submit empty form] | [inline error] | [error shown] | Passed |
| 3 | [e.g. unauthorized delete] | [open as viewer] | [action hidden/denied] | [not tested] | Not run |

## Assertions

[List the assertions that actually decided the result. Reference the user-visible
element, not the implementation detail.]

- `expect(page.getByRole('heading', { name: 'Items' })).toBeVisible()` — passed.
- `expect(page.getByText('Saved')).toBeVisible()` — failed after [step].
- [Add or remove lines as needed.]

## Visual observations

[What the temporary screenshots showed: layout, clipping, overlap, truncation,
missing states. Do not describe states that were not captured.]

- [Observation with route/state.]
- [Observation or "No visual defects observed in the captured states."]

Screenshots were temporary and were deleted after this report. Only the
observations above are retained.

## Console and network

| Check | Result | Evidence |
|---|---|---|
| Browser console errors | None / [error] | [message and route] |
| Failed network requests | None / [status] | [endpoint and status] |
| Unhandled promise rejections | None / [error] | [message] |

## What was not proven

- [Behavioral claims not covered by an assertion.]
- [Accessibility checks not performed.]
- [Responsive or cross-browser coverage not exercised.]
- [Server-side persistence or authorization not verified.]

## Artifacts and cleanup

| Item | Location | Status |
|---|---|---|
| Temporary spec | [path] | Deleted / Retained (reason) |
| Screenshots | [temp directory] | Deleted |
| Traces / videos | [temp directory] | Deleted / None created |
| `playwright-report` | [path] | Deleted / None created |
| `test-results` | [path] | Deleted / None created |
| Dev server | [command / port] | Stopped |

**Working tree:** `git status --short` → [clean / files remaining]

## Checks performed

| Check | Command / tool | Result |
|---|---|---|
| Playwright flow | [command] | Passed / Failed / Not run |
| Console check | [method] | Passed / Issues / Not run |
| Network check | [method] | Passed / Issues / Not run |
| Lint | [command] | Passed / Failed / Not run |
| Type check | [command] | Passed / Failed / Not run |
| Unit / integration tests | [command] | Passed / Failed / Not run |
| Build | [command] | Passed / Failed / Not run |

## Final recommendation

[Clear next step: ship, fix a specific defect, add missing coverage, or run the
check in an environment that was unavailable. Distinguish required fixes from
optional polish.]
