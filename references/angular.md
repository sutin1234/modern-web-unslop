# Angular

## First rule: verify the version and project style

Inspect `package.json`, the lockfile, and existing code before choosing APIs.
Confirm the installed Angular version, whether the project is standalone or
NgModule-based, which change-detection strategy it uses, and whether SSR or
hydration is enabled. Do not assume that zoneless, signal, or resource APIs are
available; verify them against the installed version.

## Components and templates

- Prefer standalone components in modern projects; do not create NgModules
  merely out of habit.
- Keep components cohesive around one UI responsibility and use `OnPush` where
  the data flow supports it.
- Use the native control flow syntax supported by the installed version rather
  than mixing several template styles.
- Keep templates declarative; move branching logic and formatting into
  component members or pipes.
- Use pure pipes for reusable display transformations; avoid impure pipes for
  expensive work.
- Use `track` or stable identity in loops; do not track by array index for
  reorderable lists.
- Declare inputs and outputs explicitly with the modern APIs the project uses,
  and keep two-way binding for genuine contracts.

## Signals and state

- Use signals for reactive state that templates or other signals consume.
- Use `computed` for derived state instead of duplicating or syncing values.
- Use `effect` only to synchronize with external systems; do not use it to
  compute ordinary derived state.
- Keep signal writes explicit and avoid hidden mutation from templates.
- Prefer local component state; introduce a shared service or store only when
  state truly spans features or routes.
- Model mutually exclusive states explicitly instead of combining booleans.
- Use `linkedSignal` or resource APIs only when the installed version supports
  them and the problem genuinely calls for them.

## Data and HTTP

- Keep HTTP calls in services with clear ownership, not scattered across
  components.
- Handle loading, empty, success, and error states explicitly.
- Unsubscribe or use `takeUntilDestroyed` / `toSignal` patterns supported by
  the project to avoid leaks.
- Avoid nested subscriptions; compose streams or derive state instead.
- Validate untrusted input at the boundary before it reaches domain logic.
- Keep secrets and privileged operations on a trusted server boundary.

## Routing and rendering

- Lazy-load feature routes where it reduces the initial bundle.
- Use functional guards and resolvers supported by the installed version
  rather than legacy class-based patterns.
- Provide meaningful route-level loading, error, and not-found handling.
- Keep server-only code out of client bundles; guard browser APIs during SSR.
- Ensure hydration produces the same markup as server rendering; avoid
  unguarded time, random, or browser-only values in templates.
- Set page metadata through the framework's supported mechanism.

## Performance

- Measure with Angular DevTools and production builds before optimizing.
- Avoid heavy work in templates and getters; use `computed` or cached values.
- Use `@defer` or lazy loading for below-the-fold or non-critical UI when the
  installed version supports it.
- Optimize images, fonts, and third-party scripts with the framework's
  supported tooling.
- Do not add state libraries, wrappers, or abstractions without a demonstrated
  need.

## Review checklist

- [ ] The installed Angular version and project style were verified.
- [ ] Components are standalone and cohesive where appropriate.
- [ ] Derived state uses `computed`; effects only synchronize external systems.
- [ ] Loops use stable tracking and templates stay declarative.
- [ ] HTTP state handling and subscription cleanup are explicit.
- [ ] Routing is lazy where useful and SSR/hydration is safe.
- [ ] Performance claims are backed by measurement.
- [ ] Relevant lint, type, test, and build commands were actually executed.
