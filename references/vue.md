# Vue

## First rule: verify the version and API style

Inspect `package.json`, the lockfile, and existing components before choosing
APIs. Confirm the installed Vue version, whether the project uses the
Composition API or Options API, `<script setup>`, and whether Nuxt or another
meta-framework owns routing and data loading. Do not convert working Options
API components without a concrete reason.

## Reactivity

- Use `ref` for primitive or replaceable values and `reactive` for structured
  objects that are mutated in place; keep the choice consistent.
- Derive values with `computed` instead of duplicating state or syncing values
  in a watcher.
- Use `watch` when a specific source change requires a side effect, and
  `watchEffect` only when automatic dependency tracking is clearly intended.
- Do not use watchers to compute ordinary derived state; that is what
  `computed` is for.
- Prefer `shallowRef` and `shallowReactive` for large or external objects that
  do not need deep reactivity.
- Remember that destructuring a reactive object loses reactivity; use
  `toRefs` or access through the object.
- Clean up timers, listeners, and subscriptions in `onUnmounted` or the
  corresponding scope.

## Components

- Keep components cohesive around one UI responsibility; split for ownership
  or reuse, not for line count.
- Declare props and emits explicitly with `defineProps` and `defineEmits`, and
  use typed props when TypeScript is present.
- Use `defineModel` only when two-way binding is a genuine component contract.
- Use slots and composition before prop drilling.
- Use `provide`/`inject` for values that genuinely span a subtree, and give
  injection keys types and defaults.
- Avoid creating a wrapper component that only forwards props without adding
  behavior or a meaningful boundary.
- Use stable `:key` values based on identity, not array indexes, for
  reorderable lists.
- Keep lifecycle hooks free of business logic that belongs in composables or
  plain functions.

## Composables and state

- Extract a composable when reusable stateful logic is shared, not to rename a
  single `ref`.
- Return refs and explicit functions from composables; avoid leaking internal
  mutable objects.
- Keep global state in a deliberate store (for example Pinia) when it truly
  spans routes; do not add a store for local component state.
- Model mutually exclusive states explicitly instead of combining booleans.

## Rendering and performance

- Use `v-if` versus `v-show` according to real mount cost and toggle
  frequency.
- Avoid expensive computation in templates; move it to `computed` or a
  helper.
- Use `v-memo` or virtual scrolling only for measured long-list problems.
- Lazy-load routes and heavy components with dynamic imports.
- Avoid shipping large client-only libraries for work the server or platform
  can do.
- Measure with Vue DevTools and real builds before optimizing.

## Server rendering

- Keep secrets and privileged data access on the server.
- Ensure data used during SSR is serializable and available on both sides.
- Guard browser-only APIs such as `window` and `document` during SSR.
- Avoid state that leaks between requests in a shared server process.
- Provide loading, empty, error, and not-found states for routed views.

## Review checklist

- [ ] The installed Vue version and API style were verified.
- [ ] Derived values use `computed`, not duplicated state or watchers.
- [ ] Watchers only perform genuine side effects and clean up after themselves.
- [ ] Props, emits, and models have explicit contracts.
- [ ] Component and composable boundaries are justified.
- [ ] Lists use stable keys and performance work is measured.
- [ ] SSR safety and serialization were considered.
- [ ] Relevant lint, type, test, and build commands were actually executed.
