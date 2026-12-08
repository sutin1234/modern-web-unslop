# Project Discovery

## Goal

Build an evidence-based picture of the project before choosing APIs, patterns,
or dependencies. Discovery is the cheapest place to prevent the most expensive
mistakes: assuming a version, router, runtime, or convention that the project
does not use.

## First rule: evidence over assumptions

Every conclusion should point to a file: a manifest, lockfile, config, script,
or source file. If the repository does not establish something, say it is
unknown instead of filling the gap from memory.

## What to inspect

### Manifests and lockfiles

- `package.json`: dependencies, scripts, package manager, workspaces.
- Lockfile: `bun.lock` / `bun.lockb`, `pnpm-lock.yaml`, `package-lock.json`, or
  `yarn.lock`. More than one lockfile is a red flag.
- `tsconfig.json`: strictness, path aliases, target, included directories.
- Runtime files: `.nvmrc`, `.node-version`, `.tool-versions`, `bunfig.toml`.
- Monorepo files: workspace globs, `turbo.json`, `nx.json`, `pnpm-workspace.yaml`.

### Scripts and CI

- Lint, format, typecheck, test, build, and preview commands actually defined.
- Test runner and browser tooling: Vitest, Jest, Playwright, Cypress.
- CI workflow: which checks run, on which versions, and which are advisory.
- Pre-commit hooks and formatting ownership.

### Framework and build configuration

- Framework config: `svelte.config.*`, `next.config.*`, `nuxt.config.*`,
  `angular.json`, `vite.config.*`, `astro.config.*`, `analog` setup.
- Router mode and directory layout: App Router vs Pages Router, file-based
  routes, `src/app/pages`, layouts, route groups.
- Rendering: SSR, SSG, prerender, client-only, hydration, adapters.
- Styling: design tokens, CSS layers, utility framework, component library.

### Data and trust boundaries

- Where server code lives: endpoints, actions, loaders, services, middleware.
- Database clients, schema files, migrations, and query helpers.
- Authentication and session handling.
- Environment variable prefixes exposed to the client.
- Third-party integrations, webhooks, queues, and background jobs.

### Tests and quality signals

- Test directories, fixtures, and the behavior they protect.
- Coverage of critical flows versus only happy paths.
- Snapshot, visual, or E2E baselines that must not be overwritten casually.
- Known skipped, flaky, or quarantined tests.

### Repository hygiene

- Generated code and build output; whether it is tracked.
- Committed secrets, `.env` files, or credentials.
- Dead scripts, unused dependencies, and abandoned configuration.
- README or docs claims that disagree with the code.

## Stack detection matrix

| Evidence | Likely conclusion | Verify before acting |
|---|---|---|
| `svelte` + `@sveltejs/kit` | SvelteKit | Svelte major, adapter, runes mode, route layout |
| `svelte` without Kit | Svelte SPA or library | Build tool, routing, SSR setup |
| `react` + `react-dom` only | React app or library | Framework (Vite, Remix, React Router), compiler |
| `next` | Next.js | App vs Pages Router, Cache Components, server actions |
| `vue` + `nuxt` | Nuxt | Vue major, Nitro, rendering mode |
| `vue` without Nuxt | Vue SPA or library | Router, state, build tool |
| `@angular/core` + `@angular/cli` | Angular | Standalone vs NgModule, zoneless, SSR |
| `@analogjs/*` | AnalogJS | Angular version, SSR/SSG, file routes |
| `astro` | Astro | Integrations, islands, rendering mode |
| `vite` alone | Build tool, not a framework | Which framework plugin is present |
| `bun.lock` + Bun scripts | Bun runtime | Whether Node is still required for tooling |
| `playwright.config.*` | Playwright available | Projects, webServer, existing specs |

## Red flags

- Multiple lockfiles or mixed package managers.
- Framework packages in `dependencies` that belong in `devDependencies`, or the
  reverse for runtime code.
- Version ranges that disagree with the lockfile or the documented version.
- Mixed router conventions, legacy APIs, and current APIs in the same feature.
- No test command, or tests that cannot run from a clean checkout.
- Source files importing generated output.
- Client bundles importing server-only modules.
- `.env` files, tokens, or credentials committed to the repository.
- Build output committed and edited by hand.
- Documentation describing a stack the code does not use.

## Discovery output

Before moving to Plan, be able to state:

- [ ] Framework(s) and exact installed versions.
- [ ] Package manager, runtime, and lockfile.
- [ ] Commands for format, lint, typecheck, test, and build.
- [ ] Router and rendering model.
- [ ] Where server-only code and trust boundaries are.
- [ ] Existing design tokens and component patterns.
- [ ] Test coverage and the most important untested flow.
- [ ] Repository constraints and unknowns that need a question.

## Review checklist

- [ ] Versions come from manifests or lockfiles, not memory.
- [ ] Scripts and CI checks were inspected, not guessed.
- [ ] Framework conventions were confirmed from configuration and nearby code.
- [ ] Trust boundaries and client-exposed configuration were identified.
- [ ] Red flags were reported with evidence.
- [ ] Unknowns are listed as unknowns, with the question that would resolve them.