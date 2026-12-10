# SolidJS

## First rule: verify the version

Inspect `package.json`, the lockfile, and existing code before choosing APIs.
Confirm the installed `solid-js` version, whether the project uses
`@solidjs/router` or SolidStart, and whether it renders on the server. Do not
assume the latest primitives or router APIs exist.

## Reactivity

- Components run once. Reactive updates come from signal reads inside JSX and
  effects, not from re-rendering the component function.
- Read signals by calling the accessor: `count()`, not `count`. Pass the
  accessor itself when a child should stay reactive.
- Keep derived values as functions. Use `createMemo` when the computation is
  expensive or several consumers read the same result.
- Do not mirror a derived value into a second signal with `createEffect`; it
  creates a second copy that is briefly out of step.
- To let a local draft follow a prop until the user edits it, initialize a
  signal with a function: `createSignal(() => props.value)`.
- Batch related writes with `batch` when intermediate states are not meaningful.

## Effects

- `createEffect(compute, effect)` has two phases: only `compute` tracks
  dependencies; `effect` runs untracked after the queue flushes.
- Use effects to synchronize with systems Solid does not own: storage, document
  title, charts, sockets, timers, and imperative browser APIs.
- Do not use effects to compute derived state, transform props, or handle an
  event that already has a handler.
- Return a cleanup function for listeners, subscriptions, and async resources.
  It runs before the next effect and when the owner is disposed.
- Writing to a signal the effect tracks creates a loop. Derive the value
  instead.
- Effects do not run during server rendering, so do not rely on them to produce
  initial HTML.

## Components and props

- Do not destructure props. Props are reactive getters; destructuring reads once
  and loses updates. Read `props.value` inside JSX or pass the accessor down.
- Type props explicitly and use `ParentProps` or `Component` where it clarifies
  ownership.
- Keep components cohesive. Solid does not need memoized wrappers or hooks to
  avoid re-renders; do not import React patterns.
- Use `children` and composition before prop drilling; use context for values
  that genuinely span a subtree.

## Control flow and lists

- Use `Show`, `For`, `Index`, `Switch`, and `Match` from `solid-js` instead of
  ad-hoc conditionals that recreate DOM.
- Use `For` for keyed identity: it reconciles by item reference. Use `Index`
  when positions are stable and only values change.
- Do not use array indexes as identity for reorderable data.
- Provide an explicit fallback with `Show` and a real empty state rather than
  rendering a blank region.

## Stores

- Use `createStore` for structured or nested state; signals are enough for
  independent primitive values.
- Update through the setter with path syntax or an updater, for example
  `setStore("items", index, "done", true)`. Do not mutate the store proxy
  directly.
- Use `produce` for readable multi-step mutations and `reconcile` when replacing
  server data while preserving object identity.
- Keep stores close to their consumers; put app-wide state in a provider.

## Context and SSR

- Create reactive context without a default so a missing provider fails loudly;
  add a default only for primitive fallbacks.
- Create providers in a component, not at module scope. Module-level state is
  shared across requests on the server.
- In SolidStart, load route data with `preload`/`createAsync` and `query`, and
  keep secrets, database access, and privileged mutations in server functions
  or actions.
- Treat server functions as public endpoints: validate and authorize inside each
  one.
- Do not touch `window`, `document`, or browser-only APIs during server render
  without a guarded client path.
- Keep data crossing the server/client boundary plain and serializable; do not
  send secrets or server-only instances.

## Performance

- Fine-grained reactivity already updates only affected DOM; do not add manual
  memoization or wrapper components to imitate React.
- Memoize with `createMemo` only for measured cost or shared derived work.
- Split heavy routes and widgets, and avoid shipping code the first screen does
  not need.
- Measure before optimizing, and prefer removing work over adding caching.

## Review checklist

- [ ] The installed Solid and router/SolidStart versions were verified.
- [ ] Props are not destructured and accessors are passed where reactivity is
      required.
- [ ] Derived values are functions or memos, not signals synced by effects.
- [ ] Effects only synchronize with external systems and clean up resources.
- [ ] Lists use keyed `For` or `Index` appropriately.
- [ ] Store updates go through the setter; no direct mutation.
- [ ] Context and app state are created per request or provider, not at module
      scope.
- [ ] Server functions validate, authorize, and keep secrets server-side.
- [ ] Loading, empty, error, and pending states are handled.

Consult official Solid documentation for version-specific behavior:
https://docs.solidjs.com/
