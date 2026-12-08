# Code Review Report

**Project:** [name]  
**Date:** [YYYY-MM-DD]  
**Scope:** [branch, commit range, or files reviewed]  
**Base:** [branch / commit reviewed against]  
**Reviewer:** modern-web-unslop

## Summary

[Two or three sentences: what the change does, overall quality, and the most
important risk. Do not assign a score.]

## Findings

### [Finding title]

- **Severity:** Critical / High / Medium / Low
- **Status:** Verified / Suspected / Recommendation
- **Category:** Correctness / Types / Security / Accessibility / Performance / Testing / Maintainability
- **Location:** `path/to/file.ts` — `symbol` or line reference
- **Evidence:** [specific observation from the diff or code]
- **Impact:** [what breaks, who is affected, and under what conditions]
- **Recommendation:** [smallest fix that addresses the cause]
- **Verification:** [test or check that would confirm the fix]

[Repeat for each finding, ordered by severity and impact.]

## Required before merge

- [Critical or high-impact finding that must be fixed.]
- [Missing test or check for a high-risk behavior.]

## Recommended

- [Medium-impact improvement that is worth doing in this change.]
- [Refactor that reduces concrete duplication or clarifies ownership.]

## Nits

- [Low-impact style, naming, or documentation suggestion.]
- [Optional polish that should not block merge.]

## Positive observations

- [Existing strength worth preserving.]

## Checks performed

| Check | Command / tool | Result |
|---|---|---|
| Formatter | [command] | Passed / Failed / Not run |
| Linter | [command] | Passed / Failed / Not run |
| Type check | [command] | Passed / Failed / Not run |
| Tests | [command] | Passed / Failed / Not run |
| Build | [command] | Passed / Failed / Not run |
| Playwright / UI | [command] | Passed / Failed / Not run |

## Scope limitations

[Files, routes, environments, or checks not covered. Note assumptions made from
reading the diff without running the application.]

## Final recommendation

[Approve, approve with required fixes, or request changes. Distinguish blocking
issues from optional improvements.]