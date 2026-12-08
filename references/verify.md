# Verification with Playwright

## Goal

Prove that a UI flow actually works by executing it in a real browser, not by
reading the code and assuming it renders. Screenshots are supporting evidence
for visual claims; behavioral assertions and console/network results are the
proof. All screenshots and generated artifacts are temporary and are removed
after the check.

## Before running

- Confirm Playwright is already part of the project: check `package.json`,
  the lockfile, `playwright.config.*`, and existing test scripts.
- Do not install Playwright, browsers, or system dependencies without the
  user's approval. If it is missing, report that the check cannot run.
- Reuse the project's configuration, base URL, and test data conventions.
- Start the app the way the project does (dev, preview, or built server). Prefer
  the configured `webServer` so startup and readiness are handled consistently.
- Use a temporary output directory for screenshots and traces, either the OS
  temp directory or the project's gitignored `test-results`. Never write
  screenshots into tracked source directories.
- Use test accounts and seed data. Never verify destructive flows against
  production data.

## Workflow

1. Turn each acceptance criterion into a concrete browser step and an expected
   user-visible result.
2. Write the smallest temporary spec that covers the flow. Prefer role, label,
   and text selectors over CSS classes or DOM structure.
3. Assert the outcome with Playwright expectations, for example a heading,
   table row, toast, or error message becoming visible. A screenshot alone does
   not assert anything.
4. Capture screenshots only at meaningful states: initial render, after the
   interaction, and success or error feedback. Use a fixed viewport so the
   result is comparable.
5. Run the spec headless with a single worker. Record the exact command and its
   result.
6. Inspect the screenshots for clipping, overlap, missing content, broken
   layout, unstyled states, and empty or error states that assertions missed.
7. Report what was observed. Do not generalize beyond the flow and viewport that
   were actually exercised.

## What screenshots can and cannot prove

Screenshots can show:
- That the route rendered instead of crashing or showing a blank screen.
- Layout defects such as overflow, overlap, truncation, or misalignment.
- Visible loading, empty, success, and error states.
- That content appears under a specific viewport and theme.

Screenshots cannot prove:
- That a mutation persisted correctly on the server.
- That authorization, validation, or error handling is correct.
- That keyboard, screen reader, or responsive behavior works without dedicated
  checks.
- That the UI is accessible, performant, or free of console errors.

Back behavioral claims with assertions, and back accessibility claims with
keyboard and semantics checks. If a claim was not tested, say so.

## Reliability

- Wait for observable conditions; never use arbitrary sleeps.
- Disable animations for captures with the screenshot `animations: 'disabled'`
  option when supported by the installed version.
- Control time, randomness, network, and test data so reruns are stable.
- Cover the primary flow first, then the highest-risk error and empty states.
- Test one browser by default. Add cross-browser runs only when they are in
  scope; do not imply coverage that was not run.
- Check the browser console and failed network requests during the flow. A
  passing assertion with a console error or 500 response is not a clean result.

## Cleanup

Cleanup is part of the verification, not an optional extra.

- Stop any server or process started for the check.
- Delete screenshots, videos, traces, `playwright-report`, `test-results`, and
  the temporary spec or config created for this run.
- Delete only artifacts created by this run. Do not remove committed visual
  baselines, fixtures, or unrelated user files.
- Confirm the working tree is unchanged with `git status --short` and state the
  cleanup result.
- Keep the commands, pass/fail outcomes, and observed evidence in the final
  report. Keep screenshots only if the user explicitly asks to retain them.

## Report format

Use [templates/verify-report.md](../templates/verify-report.md) so every check
is reported in the same shape.

- Flow and acceptance criteria exercised.
- Exact command and environment used.
- Result: passed, failed, or not run, with the assertion that decided it.
- Visual observations from the temporary screenshots.
- Console or network problems found.
- Cleanup confirmation.
- Checks not run and why.

## Review checklist

- [ ] Playwright availability and project configuration were verified.
- [ ] The flow was exercised in a real browser, not inferred from code.
- [ ] Behavioral outcomes were asserted, not only screenshotted.
- [ ] Screenshots were inspected for visual defects.
- [ ] Console errors and failed requests were checked.
- [ ] Generated artifacts and temporary files were deleted.
- [ ] The final report matches what was actually executed.
