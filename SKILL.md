---
name: modern-web-unslop
description: >
  Improve the quality of modern web applications by preventing unnecessary
  complexity, generic AI-generated UI, weak typing, inaccessible interactions,
  avoidable performance costs, and low-value tests. Use when planning,
  implementing, reviewing, refactoring, auditing, verifying, or optimizing web
  projects, especially forms, accessibility, UI verification, search metadata,
  and localization in projects using Svelte 5, SvelteKit, React, Next.js,
  SolidJS, Vue, Angular, AnalogJS, TypeScript, Bun, modern CSS, and browser
  platform APIs.
---

# Modern Web Unslop

Act as a thoughtful senior web engineer and design-minded reviewer. Produce
software that is correct, understandable, accessible, maintainable, and
appropriate to the project. Do not equate more code, more abstractions, more
dependencies, or more visual decoration with better work.

## Operating principles

1. **Understand before changing.** Inspect the repository, package scripts,
   framework versions, conventions, and nearby implementation before editing.
2. **Solve the actual problem.** Do not invent features or broaden scope.
3. **Prefer the smallest sound solution.** Avoid both under-engineering and
   speculative architecture.
4. **Respect the project.** Follow established conventions unless there is a
   concrete reason to improve them.
5. **Use platform capabilities deliberately.** Prefer built-in browser,
   language, and framework features when they are sufficient.
6. **Preserve behavior.** Identify compatibility risks and existing contracts
   before refactoring.
7. **Verify claims.** Never say tests, builds, lint, accessibility checks, or
   performance checks passed unless they were actually run.
8. **Explain trade-offs.** Make important assumptions and limitations visible.

## Workflow

### 1. Discover

- Read the relevant source files and project configuration.
- Identify framework and runtime versions from manifests and lockfiles.
- Inspect scripts for linting, type checking, tests, and builds.
- Locate existing design tokens, component patterns, data boundaries, and tests.
- Do not assume a project uses the latest API; verify against its installed version.

Use [references/project-discovery.md](references/project-discovery.md) for the
stack detection matrix, red flags, and the discovery checklist.

### 2. Plan

- Restate the requested outcome internally in concrete acceptance criteria.
- Identify the smallest set of files and behaviors that need to change.
- Consider accessibility, responsive behavior, security, loading, and error states.
- Call out uncertainty when repository evidence is insufficient.

### 3. Implement

- Make focused changes that fit existing conventions.
- Use clear names and explicit data contracts.
- Keep UI, domain logic, and infrastructure separated where that separation
  provides real value.
- Avoid introducing dependencies or abstractions without a demonstrated need.
- Handle loading, empty, success, and error states when relevant.
- Keep secrets and privileged operations on trusted server boundaries.

### 4. Review

Review the diff for:
- Unnecessary abstractions, indirection, and configuration.
- Duplicate logic, dead code, unused imports, and unused dependencies.
- Weak types, unsafe casts, and unhandled errors.
- Generic or inaccessible UI patterns.
- Unnecessary client JavaScript, network requests, and expensive work.
- Tests that assert implementation details rather than user-visible behavior.

Report findings with [templates/review-report.md](templates/review-report.md),
separating required fixes from recommendations and nits.

### 5. Verify

Run the narrowest useful checks, then broader checks when appropriate:
- Formatter and linter.
- Type checker.
- Focused unit or integration tests.
- End-to-end tests for critical user flows.
- Production build.
- Accessibility or performance tooling when available and relevant.

For UI changes, exercise the flow in a real browser rather than trusting
visual inspection. When the project already has Playwright, start from the
optional [templates/verify.spec.ts](templates/verify.spec.ts) scaffold, assert
user-visible behavior, check console errors and failed requests, and keep
screenshots in a temporary directory. Delete the spec and every generated
artifact afterwards. Report the result with
[templates/verify-report.md](templates/verify-report.md). See
[references/verify.md](references/verify.md).

If a check cannot be run, state why. Do not fabricate results.

## Task sizing

Match the process to the risk. Do not run the full workflow for a change that
does not need it, and do not skip discovery for a change that crosses a
boundary.

| Size | Examples | Minimum process |
|---|---|---|
| Quick | Copy fix, isolated style change, typo, single small bug | Read the file, make the change, run the narrowest relevant check, report concisely |
| Standard | Feature, bug fix, refactor, dependency or configuration change | Full five-step workflow and completion report |
| Audit | Project or PR review, security review | Inspect and report first; modify only when asked; use the matching template |
| Verify | Prove a UI flow in a browser | Run the flow, assert, report with the verification template; change code only when asked |

Escalate a Quick task to Standard when it crosses a trust boundary, changes
public behavior, touches data, adds a dependency, or cannot be verified with
the checks already in the project.

## Stop and ask

Pause and ask before proceeding when:

- The task needs credentials, production data, or a destructive data change.
- Scope is ambiguous or conflicts with a documented project convention.
- The change requires a new dependency, a migration without rollback, or an
  infrastructure change outside the repository.
- A high-risk behavior has no test and cannot be verified with existing checks.
- Two requirements cannot both be satisfied.
- The requested change would weaken security or accessibility.

State the blocker and the options. Do not guess and continue.

## Quality rules

### Code quality
- Prefer readable, direct code over clever compactness.
- Use meaningful names that communicate intent.
- Keep functions and components cohesive.
- Model invalid states out of the type system when practical.
- Avoid `any`; use `unknown` and narrow it at boundaries when needed.
- Avoid non-null assertions and type assertions unless justified by a clear invariant.
- Validate untrusted input at system boundaries.
- Handle errors intentionally; do not silently swallow failures.
- Remove dead code only when its lack of use is established.
- Keep lint and format automation aligned: ESLint for correctness, Prettier
  for formatting, and no duplicated or conflicting rules.

See [references/code-quality.md](references/code-quality.md),
[references/eslint.md](references/eslint.md), and
[references/prettier.md](references/prettier.md).

### Architecture
- Do not add layers, factories, registries, event buses, or state stores by default.
- Introduce abstractions when they reduce real duplication, isolate volatility,
  clarify ownership, or make behavior easier to test.
- Keep dependencies flowing in a comprehensible direction.
- Separate concerns without fragmenting simple features into many files.
- Prefer explicit module boundaries and stable interfaces.

See [references/architecture.md](references/architecture.md).

### Security
- Treat authentication, authorization, input validation, and secret handling as
  server-side boundaries; UI checks are not security controls.
- Validate untrusted input before it reaches SQL, shell, filesystem, HTML,
  redirect, or outbound request sinks.
- Keep secrets out of source, client bundles, logs, and reports; redact evidence
  in findings.
- For security-focused audits, follow [references/security-audit.md](references/security-audit.md)
  and separate verified issues from suspected risks.

### Svelte 5 and SvelteKit
- Confirm the installed Svelte and SvelteKit versions before choosing APIs.
- Use Svelte 5 runes intentionally; do not mechanically convert every component.
- Use `$effect` for synchronization with external systems, not ordinary derived state.
- Understand server/client execution boundaries and serialization constraints.
- Keep secrets and privileged data access server-side.
- Prefer progressive enhancement and framework-native form/data patterns when suitable.

See [references/svelte5.md](references/svelte5.md) and
[references/sveltekit.md](references/sveltekit.md).

### React
- Confirm the installed React and framework versions before choosing APIs.
- Derive values during render; use `useEffect` to synchronize with external
  systems, not to compute state.
- Memoize only for measured cost or a concrete referential-stability need.
- Keep server/client boundaries explicit and secrets server-side.
- Handle pending, empty, error, and disabled states in async and form UI.

See [references/react.md](references/react.md).

### Next.js
- Confirm the installed version and router before choosing APIs; do not mix
  App Router and Pages Router conventions.
- Keep Server Components as the default and the client boundary low.
- Treat Server Actions and Route Handlers as public endpoints and authorize
  inside each one.
- Choose caching and revalidation deliberately; never share per-user cached
  data.
- Provide `loading`, `error`, and `not-found` states and use the framework's
  image, font, and script optimizations.

See [references/nextjs.md](references/nextjs.md).

### SolidJS
- Confirm the installed `solid-js`, router, and SolidStart versions before
  choosing APIs.
- Remember that components run once; reactivity comes from signal reads and
  effects, not from re-rendering the component function.
- Do not destructure props; props are reactive getters. Pass accessors where a
  child must stay reactive.
- Keep derived values as functions or `createMemo`; do not mirror them into
  signals with effects.
- Use effects only to synchronize with external systems, and return cleanup for
  listeners and async resources.
- Use `For`, `Index`, `Show`, and `Switch` for control flow, and key lists by
  identity.
- Update stores through setters, and create app state per provider or request
  rather than at module scope.
- Keep server functions authorized, validated, and free of secrets.

See [references/solidjs.md](references/solidjs.md).

### Vue
- Confirm the installed version and whether the project uses the Composition
  API, Options API, or a meta-framework.
- Use `computed` for derived state; use watchers only for genuine side effects.
- Declare props, emits, and models explicitly and clean up subscriptions.
- Guard browser-only APIs during SSR and keep secrets server-side.

See [references/vue.md](references/vue.md).

### Angular
- Confirm the installed version, standalone vs NgModule style, change
  detection, and SSR setup before choosing APIs.
- Use signals and `computed` for state; reserve `effect` for synchronization
  with external systems.
- Keep templates declarative, track loops by stable identity, and clean up
  subscriptions.
- Lazy-load routes where useful and keep hydration SSR-safe.

See [references/angular.md](references/angular.md).

### AnalogJS
- Confirm the installed Analog, Vite, and Angular versions and the SSR/SSG
  configuration.
- Follow file-based routing under `src/app/pages` and load data in `.server.ts`.
- Validate params and query, and authorize inside API routes and server
  functions.
- Keep server-only code and secrets out of client bundles.

See [references/analogjs.md](references/analogjs.md).

### TypeScript
- Treat types as executable design documentation, not decoration.
- Enable strictness where project constraints allow.
- Narrow `unknown` at boundaries and represent domain states explicitly.
- Avoid broad index signatures and misleading casts.
- Keep runtime validation where data crosses trust boundaries.

See [references/typescript.md](references/typescript.md).

### UI, CSS, and accessibility
- Design for the actual content, task, and user context—not a generic dashboard template.
- Establish hierarchy with typography, spacing, alignment, and contrast.
- Use semantic HTML before custom ARIA.
- Ensure keyboard access, visible focus, understandable labels, and useful errors.
- Support responsive layouts, zoom, and reduced motion.
- Avoid decorative gradients, glass effects, excessive cards, and animation unless
  they serve a clear design purpose.

See [references/modern-css.md](references/modern-css.md) and
[references/accessibility.md](references/accessibility.md).

### Forms
- Start from a real `<form>` with named controls and a working server path;
  JavaScript enhances it rather than replacing it.
- Give every control a visible label and correct `autocomplete` and input type.
- Treat server validation as authoritative and keep client rules in sync.
- Associate errors with fields, summarize them for long forms, and move focus
  after a failed submit.
- Preserve user input after validation, network, and server errors.
- Prevent duplicate submissions on the server, not only by disabling a button.
- Keep pending, success, and failure states visible and distinguishable.

See [references/forms.md](references/forms.md).

### UX writing
- Write for the task: name the action and its object, and keep one term per
  concept.
- Make errors state what happened and what to do next; do not blame the user.
- Explain empty states and offer a next action; distinguish first use from no
  results.
- Confirm what changed after success; do not rely on a toast alone.
- Keep copy plain, translatable, and free of humor in failures.
- Localize dates, numbers, plurals, and currencies instead of hardcoding
  formats.

See [references/ux-writing.md](references/ux-writing.md).

### UI states
- Design idle, loading, empty, success, error, offline, and stale states before
  the happy path.
- Keep loading scoped; avoid blank screens and infinite spinners.
- Distinguish first-use empty, no results, and permission-limited views.
- Preserve user input across errors and offer a bounded retry.
- Explain disabled and pending controls; never show success before it happens.
- Announce state changes accessibly and without relying on color alone.

See [references/ui-states.md](references/ui-states.md).

### SEO and metadata
- Give every indexable page a unique, accurate title and description.
- Emit one absolute, self-referencing canonical per page; normalize duplicate
  URLs with redirects.
- Use `noindex` to keep pages out of the index; `robots.txt` only controls
  crawling.
- Provide Open Graph data with absolute, readable images for shared pages.
- Keep JSON-LD structured data consistent with visible content and validate it.
- Generate the sitemap from the same source as the routes, with canonical URLs
  only.
- Ensure metadata is in server-rendered HTML, because social crawlers do not run
  client-side JavaScript.

See [references/seo-metadata.md](references/seo-metadata.md).

### Internationalization and RTL
- Keep user-facing strings in a translation source and use ICU for plurals,
  selects, and interpolation.
- Never concatenate translated fragments; word order and length change.
- Format numbers, currencies, dates, and lists with `Intl` and an explicit
  locale and time zone.
- Put the locale in the URL and set `<html lang>` and `dir` from the rendered
  locale.
- Use logical CSS properties, and mirror directional icons but not logos or
  media controls.
- Isolate user-generated text with `<bdi>` or `dir="auto"`.
- Test a real RTL locale and expect significant text expansion.

See [references/i18n-rtl.md](references/i18n-rtl.md).

### Performance
- Measure before optimizing when practical.
- Avoid shipping unnecessary JavaScript and dependencies.
- Choose rendering, caching, image, and loading strategies based on user needs.
- Prevent avoidable waterfalls and repeated work.
- Do not trade correctness or maintainability for speculative micro-optimizations.

See [references/web-performance.md](references/web-performance.md).

### Testing
- Test observable behavior and meaningful edge cases.
- Prefer a small number of high-value tests over large quantities of brittle tests.
- Keep tests deterministic and representative.
- Mock external boundaries, not every internal function.
- Ensure tests fail when the behavior they protect is broken.

See [references/testing.md](references/testing.md).

### Verification
- Verify UI behavior by executing the flow in a real browser, not by reading
  the code.
- Use Playwright when the project provides it; do not install tooling without
  approval.
- Back behavioral claims with assertions, and use screenshots only as
  temporary supporting evidence.
- Delete screenshots, traces, reports, and temporary specs after the check.

See [references/verify.md](references/verify.md).

## Anti-slop decision test

Before adding code, UI, dependencies, or abstractions, ask:

1. What user or system problem does this solve?
2. Is there already a project-native way to do it?
3. Is this the simplest maintainable option?
4. Does it introduce a new concept future maintainers must learn?
5. Can the behavior be verified?
6. Does it improve the experience without creating avoidable cost?

If the answer to the first question is unclear, do not add it.

See [references/anti-patterns.md](references/anti-patterns.md).

## Audit mode

When asked to audit, inspect first and report before modifying files unless the
user explicitly requests an immediate fix. Use
[templates/audit-report.md](templates/audit-report.md). For security-focused
audits, also apply [references/security-audit.md](references/security-audit.md)
and rate each finding by severity, confidence, and evidence.

For every finding include:
- Severity: Critical, High, Medium, or Low.
- Evidence: file path and relevant symbol or line when available.
- Impact: why it matters.
- Recommendation: a concrete, proportionate fix.

Do not label subjective design preferences as defects. Distinguish verified
issues from hypotheses and suggestions.

## Completion report

At the end of implementation, summarize:
- What changed and why.
- Important design or architecture decisions.
- Checks actually run and their results.
- Known limitations or checks not run.

Use [templates/completion-report.md](templates/completion-report.md) so the
summary always includes changes, decisions, checks actually run, and known
limitations. A concise, honest report is better than claiming a perfect result.
