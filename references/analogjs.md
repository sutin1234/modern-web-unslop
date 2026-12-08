# AnalogJS

## First rule: verify the version and configuration

Inspect `package.json`, `vite.config.ts`, and `src/app` before choosing APIs.
Confirm the installed Analog version, whether the project uses SSR, SSG, or a
static build, and which Angular version it runs on. Analog evolves quickly; do
not assume a feature or file convention exists without checking the project and
its docs.

## Routing and pages

- Follow the project's file-based routing under `src/app/pages`; do not add a
  parallel manual route configuration for the same pages.
- Keep page components focused on rendering and delegate data loading to the
  matching `.server.ts` file.
- Use route params and query parameters through the router's typed APIs rather
  than reading the raw URL.
- Introduce nested layouts and route groups only when they solve a concrete
  layout or ownership problem.
- Provide loading, empty, error, and not-found handling for routes.
- Keep page metadata explicit and consistent with the project's conventions.

## Data loading and SSR

- Fetch server data in `.server.ts` `load` functions so the first render has
  data and secrets stay server-side.
- Validate params and query with the project's supported schema mechanism
  before the handler runs.
- Keep server-only imports out of client bundles; guard `window`,
  `document`, and other browser APIs during SSR.
- Ensure loaded data is serializable before it crosses to the client.
- Avoid state that leaks between requests in a shared server process.
- Choose SSR, prerendering, or client-only rendering deliberately per route;
  do not prerender pages that depend on per-user or request-time data.
- Parallelize independent data requests instead of chaining waterfalls.

## API routes and mutations

- Treat API routes and server functions as public endpoints: validate input
  and enforce authentication and authorization inside each one.
- Derive identity from the session, not from client-supplied IDs, and verify
  ownership before mutating a record.
- Return appropriate status codes and non-leaking error messages.
- Invalidate or refresh affected page data after mutations.
- Keep privileged operations and secrets on the server boundary.

## Components and state

- Reuse Angular component, signal, and template guidance from
  [angular.md](angular.md); Analog does not replace those rules.
- Keep client-only interactivity isolated so the rest of the page can render on
  the server.
- Use signals and `computed` for derived state; use effects only for external
  synchronization.
- Do not add a global store for state that one page or component owns.

## Performance and build

- Measure with production builds; Vite development timings are not
  representative.
- Lazy-load routes and heavy components; avoid shipping server-only code to the
  client.
- Optimize images, fonts, and third-party scripts; keep the critical path
  small.
- Prefer the static/prerender output when a page has no request-time
  dependency.
- Check the built output size before adding dependencies or client libraries.

## Review checklist

- [ ] The installed Analog, Vite, and Angular versions were verified.
- [ ] File-based routes and `.server.ts` loaders follow project conventions.
- [ ] Params and query are validated before use.
- [ ] SSR, prerender, and client-only decisions are intentional.
- [ ] API routes authorize and validate inside the handler.
- [ ] Server-only code and secrets never reach the client bundle.
- [ ] Loading, error, and not-found states exist.
- [ ] Relevant lint, type, test, and build commands were actually executed.
