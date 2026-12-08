# Web Performance

## Goal

Improve real user experience without premature optimization. Measure where
possible and focus on the largest user-visible costs.

## JavaScript and dependencies

- Ship only code needed for the current experience.
- Avoid dependencies for small tasks that platform APIs handle well.
- Check package size, maintenance status, compatibility, and transitive cost
  before adding a dependency.
- Split code at meaningful route or interaction boundaries.
- Avoid expensive work during startup and initial rendering.
- Do not add memoization without evidence that recomputation is costly.

## Network and data

- Avoid request waterfalls when independent requests can safely run concurrently.
- Reuse data when cache semantics allow it.
- Set explicit cache behavior for dynamic and sensitive responses.
- Avoid polling when events, streaming, or user-driven refresh are more appropriate.
- Keep payloads proportional to what the UI needs.
- Handle cancellation and stale responses for asynchronous UI where relevant.

## Images and media

- Use appropriate formats and responsive image sizes.
- Reserve layout space to reduce layout shifts.
- Lazy-load offscreen media when it helps; do not lazy-load critical above-the-fold
  content indiscriminately.
- Provide meaningful alternative text for informative images.
- Avoid autoplaying heavy media without a clear user benefit.

## Rendering

- Choose SSR, static rendering, or client rendering based on content freshness,
  interactivity, SEO, and deployment constraints.
- Avoid unnecessary hydration and client-side JavaScript.
- Keep expensive rendering work out of frequently updated paths.
- Avoid layout thrashing from repeated read/write cycles.

## Measurement

Use available tools such as browser performance panels, Lighthouse, Web Vitals,
bundle analyzers, and real-user monitoring. Record the test conditions and avoid
treating one synthetic score as the whole user experience.

## Review

- What is the likely bottleneck?
- Is there evidence for the proposed optimization?
- Does it improve user-perceived performance?
- Does it add complexity or regress correctness?
- Can the result be measured after the change?
