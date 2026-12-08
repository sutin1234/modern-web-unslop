# Anti-Patterns: AI Slop and Overengineering

This list is a review aid, not an automatic ban. Context matters: a pattern is a
problem when it adds cost without sufficient value.

## Code and architecture

- **Premature abstraction:** generic factories, base classes, registries, or
  interfaces created for hypothetical future reuse.
- **Wrapper proliferation:** components or functions that only rename or forward
  every argument without adding behavior or a meaningful boundary.
- **Utility dumping ground:** unrelated helpers accumulated in a catch-all module.
- **Duplicate state:** storing values that can be derived reliably.
- **Boolean soup:** many boolean flags creating unclear or contradictory modes.
- **Silent fallback:** hiding errors behind empty arrays, fake success, or defaults.
- **Unsafe typing:** broad `any`, unchecked casts, and non-null assertions used
  to silence the compiler.
- **Dependency inflation:** adding packages for trivial functionality already
  available in the platform or project.

## UI and CSS

- **Generic dashboard template:** same sidebar, stat cards, gradient header, and
  chart layout regardless of the product's actual task.
- **Decorative overload:** gradients, glow, glassmorphism, shadows, and animation
  with no functional or brand purpose.
- **Card everything:** wrapping every section in a bordered rounded rectangle.
- **Hierarchy by color alone:** using accent colors instead of meaningful
  typography, spacing, and grouping.
- **Fake controls:** visual elements that look interactive but do not work.
- **Placeholder UX:** missing loading, empty, error, disabled, or success states.
- **Accessibility afterthought:** clickable `div`s, missing labels, hidden focus,
  and color-only status indicators.

## Testing and documentation

- **Snapshot-only confidence:** snapshots used without behavior assertions.
- **Mock theater:** tests mock the implementation so thoroughly that no real
  contract is exercised.
- **Happy-path-only tests:** no validation, error, boundary, or permission cases.
- **Documentation echo:** long explanations that repeat obvious code without
  documenting decisions, constraints, or usage.
- **Unverified claims:** reporting checks as passed when they were not run.

## How to report

For each finding:
1. Point to concrete evidence.
2. Explain the user, maintenance, security, or performance impact.
3. Recommend the smallest useful correction.
4. Separate objective defects from subjective design opportunities.

Never rewrite an entire system merely because it contains one anti-pattern.
