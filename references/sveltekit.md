# SvelteKit

## First rule: verify the version and project conventions

Inspect the installed SvelteKit version, adapter, route structure, and current
data-loading patterns. Do not copy APIs from a different major version.

## Rendering and data loading

- Choose server or universal load functions based on data access, security,
  serialization, and rendering needs.
- Keep credentials and privileged operations on the server.
- Do not import server-only modules into browser-executed code.
- Return only data required by the page; avoid leaking internal records.
- Handle errors and redirects using framework-supported mechanisms.
- Avoid fetching the same data in multiple layers without a clear reason.
- Consider caching and invalidation semantics when data changes.

## Forms and mutations

- Prefer native forms and progressive enhancement when suitable.
- Validate all untrusted input on the server, even if client validation exists.
- Authorize every mutation on the server; hidden UI is not authorization.
- Return useful validation errors in a shape the UI can render.
- Prevent accidental duplicate submissions where the operation requires it.
- Keep mutation side effects and cache invalidation explicit.

## Routing and components

- Use the file-based routing model rather than inventing a parallel router.
- Keep route-specific composition in route files and reusable UI in components.
- Avoid turning every route into a generic configurable page framework.
- Handle loading, empty, error, and not-found states intentionally.

## Security review

- Check server/client boundaries.
- Check authorization on every protected read and write.
- Avoid exposing secrets through public environment variables or serialized data.
- Validate redirects and user-controlled URLs.
- Treat cookies, sessions, and CSRF protections according to the project's auth model.

Official documentation:
https://svelte.dev/docs/kit/introduction
