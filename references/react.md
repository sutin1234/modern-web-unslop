# React

## First rule: verify the version

Inspect `package.json`, the lockfile, and existing code before choosing APIs.
Confirm the installed React and React DOM versions, whether the project uses a
framework (Next.js, Remix, React Router), and whether Server Components or
Actions are available. Do not assume React 19 features exist.

## Components and hooks

- Use function components and call hooks at the top level, never in conditions,
  loops, or after an early return.
- Keep components cohesive around one UI responsibility. Split when ownership
  or reuse becomes unclear, not to hit a line-count target.
- Do not create a wrapper component that only forwards props without adding
  behavior or a meaningful boundary.
- Use stable keys based on item identity; do not use array indexes for
  reorderable lists.
- Extract a custom hook when it encapsulates reusable stateful logic, not to
  rename a single `useState`.
- Use `children` and composition before prop drilling. Use context only for
  values that genuinely span a subtree.
- Keep props explicit and narrowly typed. Avoid passing large unrelated bundles
  through several layers.

## State

- Keep state minimal. Derive values during render instead of mirroring them in
  state and syncing with an effect.
- Use `useState` for local state, `useReducer` for complex or related
  transitions, and `useSyncExternalStore` to subscribe to external stores.
- Lift state only as far as the nearest common consumer needs it.
- Avoid duplicating the same fact in multiple state values, props, and caches.
- Do not copy props into state unless the initial value must be captured
  intentionally.
- Model mutually exclusive states explicitly instead of combining several
  booleans that can contradict each other.

## Effects

- Use `useEffect` to synchronize with an external system: subscriptions,
  timers, imperative browser APIs, or third-party widgets.
- Do not use effects to compute derived values, transform props, or respond to
  an event that already has a handler.
- Always return cleanup for subscriptions, listeners, and async resources, and
  guard against updates after unmount or stale responses.
- Keep object and function dependencies stable, or move non-reactive logic out
  of the effect so it does not re-run unnecessarily.
- Understand StrictMode's development-only setup/cleanup cycle. Fix the effect
  instead of disabling StrictMode.
- Use `useLayoutEffect` only when measurement must happen before paint, and
  never during server rendering.

## Rendering and performance

- Measure with React DevTools Profiler before adding memoization.
- Use `useMemo`, `useCallback`, and `React.memo` only for measured cost or
  when referential stability is required by a dependency or memoized child.
- Split large routes and heavy widgets with `lazy` and `Suspense`; avoid
  shipping code the first screen does not need.
- Avoid expensive computation and layout reads during render.
- Virtualize only lists that are proven long; do not add the dependency
  speculatively.
- Provide meaningful loading, empty, error, and disabled states rather than
  rendering placeholder shells.

## Server and client boundaries

- Keep secrets, database access, and privileged logic on the server.
- Mark client components only where interactivity requires it; keep the client
  boundary as low in the tree as practical.
- Ensure data passed across the server/client boundary is serializable.
- Do not send secrets, server-only objects, or non-serializable values as props.
- Handle server rendering safely: no `window`, `document`, or browser-only APIs
  during render without a guarded path.

## Forms and async UI

- Prefer framework-native or React Actions patterns for mutations when the
  installed version supports them.
- Track pending, success, and error states explicitly; disable duplicate submits
  while a request is in flight.
- Use error boundaries for render-time failures and handle expected request
  errors near the interaction that caused them.
- Do not fire data requests from effects when an event, loader, or action is the
  correct trigger.

## Review checklist

- [ ] The installed React version and framework were verified before choosing
      APIs.
- [ ] Hooks follow the rules and effects only synchronize with external systems.
- [ ] State is minimal and not duplicated or mirrored from props.
- [ ] Memoization is justified by measurement or a concrete stability need.
- [ ] Server/client boundaries keep secrets and privileged code server-side.
- [ ] Loading, empty, error, and disabled states are handled.
- [ ] Keys are stable and list rendering is efficient.
- [ ] Relevant lint, type, and test commands were actually executed.
