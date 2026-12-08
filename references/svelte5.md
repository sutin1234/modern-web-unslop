# Svelte 5

## First rule: verify the version

Inspect `package.json`, the lockfile, and existing code before using Svelte 5
features. Do not assume every project has upgraded or uses runes mode everywhere.

## Runes

- Use `$state` for reactive state that needs to be shared or updated.
- Use `$derived` for values that can be computed from other state.
- Use `$effect` for synchronization with external systems, subscriptions,
  imperative APIs, or side effects that cannot be expressed declaratively.
- Do not use `$effect` to copy one piece of state into another or to calculate
  ordinary derived values.
- Keep effects small, make cleanup explicit, and avoid feedback loops.
- Use `$props` with clear prop types and defaults.
- Use `$bindable` only when two-way binding is a genuine component contract.

## Components

- Keep components cohesive around a meaningful UI responsibility.
- Do not create a component for every element or trivial wrapper.
- Prefer composition and snippets where they simplify repeated markup.
- Keep data fetching and domain rules out of presentational components when
  separation makes ownership clearer.
- Avoid passing large unrelated prop bundles through many component layers.
- Use stable keys for each blocks when item identity matters.

## Events and bindings

- Follow the event and binding conventions supported by the installed Svelte
  version and the repository's existing code.
- Avoid mixing legacy event directives and newer event attributes without a
  deliberate migration reason.
- Ensure custom controls expose correct keyboard and accessibility behavior.
- Do not use binding as a substitute for a clear state ownership model.

## Reactivity review

- Is this value derived or independently mutable?
- Does an effect synchronize with an external system?
- Can a derived value replace duplicated state?
- Can the component be simpler without losing clarity?
- Are subscriptions and imperative resources cleaned up?

Consult official Svelte documentation for version-specific behavior:
https://svelte.dev/docs/svelte/overview
