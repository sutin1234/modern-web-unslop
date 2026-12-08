# Next.js

## First rule: verify the version and conventions

Inspect `package.json`, the lockfile, and the existing route tree before
choosing APIs. Confirm the installed Next.js version, whether the project uses
the App Router or Pages Router, and whether newer features such as Cache
Components are enabled. Do not mix router conventions or assume defaults from a
different major version.

## Rendering and data loading

- Prefer Server Components in the App Router and keep the client boundary as
  low in the tree as practical.
- Fetch data on the server for initial render; avoid duplicating the same
  request on the client.
- Parallelize independent requests; avoid sequential waterfalls in layouts and
  pages.
- Keep server-only code, secrets, and privileged access out of client
  components and out of props.
- Pass only serializable data across the server/client boundary.
- Provide `loading`, `error`, and `not-found` states for routes instead of
  relying on blank screens or unhandled rejections.
- Use `Suspense` boundaries to stream slow sections rather than blocking the
  whole page.
- Call request-scoped APIs such as cookies and headers only where dynamic
  rendering is actually required.

## Caching and revalidation

- Verify the caching behavior of the installed version; do not assume that
  `fetch` is cached or uncached by default.
- Decide deliberately between static rendering, dynamic rendering, and
  time-based revalidation.
- When Cache Components are enabled, use `use cache` with `cacheLife` and
  `cacheTag` instead of mixing old and new caching models.
- Scope cached data correctly. Never cache per-user or authorization-dependent
  data under a shared key.
- Invalidate with `revalidatePath` or `revalidateTag` after mutations that
  change the cached data.
- Treat cache keys, tags, and TTLs as part of the data contract, not incidental
  configuration.

## Mutations

- Use Server Actions for form mutations in the App Router when they fit the
  project's patterns.
- Treat every Server Action and Route Handler as a public endpoint: verify the
  session and authorization inside it, not only in the UI.
- Take stable identifiers from the client, look up the record on the server,
  and verify ownership to prevent IDOR.
- Validate and normalize input before it reaches the database or filesystem.
- Return clear, non-leaking error results and handle failure states in the UI.
- A Route Handler is an HTTP API: validate methods, parameters, and payloads,
  and return appropriate status codes.

## Routing and structure

- Use layouts for shared shell and navigation, not for hiding data fetching
  that every page needs.
- Introduce route groups, parallel routes, or intercepting routes only when
  they solve a concrete navigation or layout problem.
- Keep route segments cohesive; do not split a simple feature across many
  files for appearance.
- Use the Metadata API for titles, descriptions, and social data instead of
  hand-written head tags.
- Mark a file `'use client'` only when it needs state, effects, browser APIs,
  or event handlers.

## Performance

- Use `next/image` with correct dimensions, `sizes`, and `priority` for the
  actual layout and viewport.
- Load fonts through `next/font` and avoid layout shift from late font swaps.
- Analyze the bundle before adding client-side libraries or dynamic imports.
- Keep third-party scripts off the critical path and load them with the
  appropriate strategy.
- Avoid large client components that could stay server-rendered.
- Measure with real builds and profiling; development-mode timings are not
  representative.

## Review checklist

- [ ] The installed version and router were verified before choosing APIs.
- [ ] Server/client boundaries keep secrets and privileged code server-side.
- [ ] Authorization is enforced inside every Server Action and Route Handler.
- [ ] Caching and revalidation match the data's freshness and audience.
- [ ] Loading, error, not-found, and empty states exist for routes.
- [ ] Client components are limited to what needs interactivity.
- [ ] Images, fonts, and scripts follow framework optimizations.
- [ ] Relevant lint, type, test, and build commands were actually executed.
