# Accessibility

## Goal

Make core tasks perceivable, operable, understandable, and robust for people
using different devices and assistive technologies.

## Semantic structure

- Use native HTML elements for their intended purpose.
- Use buttons for actions and links for navigation.
- Use headings in a logical hierarchy.
- Associate form controls with visible labels.
- Use ARIA only when native semantics are insufficient.
- Do not add redundant or incorrect ARIA roles.

## Keyboard and focus

- Ensure all interactive controls are keyboard reachable.
- Preserve a visible focus indicator.
- Maintain logical focus order.
- Support Escape and expected keyboard behavior for dialogs and menus.
- Manage focus when opening and closing modal interfaces.
- Avoid positive `tabindex` values.

## Forms and feedback

- Identify required fields clearly.
- Provide specific, actionable validation messages.
- Associate errors with their controls.
- Do not rely on color alone to communicate status.
- Announce important dynamic updates appropriately without overwhelming users.

## Visual and motion

- Check text and control contrast.
- Support zoom and text resizing.
- Provide alternatives for meaningful images and media.
- Respect `prefers-reduced-motion`.
- Avoid flashing content and motion that can cause discomfort.
- Do not disable browser zoom.

## Testing

- Test keyboard-only flows.
- Inspect accessible names and roles.
- Use automated checks as a supplement, not a substitute, for manual review.
- Test representative flows with a screen reader when feasible.
- Do not claim WCAG conformance based only on a lint or automated scan.

## Review checklist

- [ ] Semantic HTML is used.
- [ ] Keyboard operation and focus are clear.
- [ ] Labels and accessible names are meaningful.
- [ ] Errors and status changes are understandable.
- [ ] Contrast and zoom are usable.
- [ ] Motion preferences are respected.
