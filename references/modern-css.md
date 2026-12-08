# Modern CSS and UI

## Goal

Create interfaces with a clear purpose, visual hierarchy, and consistent behavior.
Avoid generic AI-generated layouts that rely on decoration instead of design.

## Design before decoration

- Understand the content, user task, and information hierarchy.
- Choose a layout that fits the content rather than defaulting to cards.
- Establish a deliberate type scale, spacing scale, and color system.
- Use design tokens when the project has a design system.
- Preserve existing brand and product conventions.
- Use whitespace, alignment, and typography before adding borders or shadows.
- Use gradients, blur, glow, and animation only when they support the visual concept.
- Avoid arbitrary color palettes and excessive accent colors.

## Layout and responsive behavior

- Use Grid for two-dimensional layout and Flexbox for one-dimensional alignment.
- Use intrinsic sizing and content-aware constraints where appropriate.
- Consider `min-width: 0`, overflow, long content, and localization.
- Use container queries when a component must respond to its available space.
- Prefer fluid sizing with sensible bounds over many arbitrary breakpoints.
- Test narrow, medium, and wide viewports.
- Ensure layouts remain usable at zoom and with larger text.

## CSS maintainability

- Prefer component-scoped or clearly organized styles consistent with the project.
- Avoid excessive specificity and `!important`.
- Use custom properties for meaningful shared values.
- Avoid creating a token for every one-off value.
- Avoid brittle selectors tied to incidental DOM structure.
- Use logical properties when they improve writing-direction support.
- Respect reduced-motion preferences.

## UI review

- Is the primary action visually clear?
- Does the hierarchy reflect the importance of information?
- Is the layout appropriate to this content?
- Are spacing and typography consistent?
- Does it work responsively and with zoom?
- Is decoration doing useful work?
- Are empty, loading, error, and disabled states designed?
