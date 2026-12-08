# Architecture

## Goal

Choose boundaries that make the system easier to change. Architecture is a tool
for managing complexity, not a deliverable measured by the number of folders.

## Principles

- Start from the existing architecture and the feature's actual requirements.
- Keep related behavior and data close together.
- Separate UI, domain rules, and infrastructure when their responsibilities
  differ or need independent testing.
- Make dependencies point toward stable policies rather than volatile details.
- Prefer explicit interfaces at meaningful boundaries.
- Keep modules cohesive and avoid catch-all `utils` or `helpers` modules.
- Use dependency injection only when it improves substitution, testing, or lifecycle
  management.
- Avoid global mutable state unless the application genuinely needs shared state.
- Avoid circular dependencies and hidden import-time side effects.

## When to introduce an abstraction

An abstraction is justified when it:
- Removes meaningful duplication across multiple callers.
- Encapsulates a volatile implementation behind a stable contract.
- Represents a domain concept with its own rules.
- Makes complex behavior independently testable.
- Clarifies ownership, lifecycle, or resource management.

Do not abstract merely because:
- A function is used once.
- A file seems short.
- A framework offers a pattern.
- The code might be reused someday.
- A generic base class or factory feels more sophisticated.

## State ownership

- Keep state as close as practical to the components or modules that own it.
- Lift state only when multiple consumers need coordinated access.
- Derive values rather than storing duplicate state.
- Make persistence and synchronization explicit.
- Define loading, error, and stale-data behavior for asynchronous state.

## Architecture review

- [ ] Each module has a clear responsibility.
- [ ] Dependencies are understandable and directional.
- [ ] State has an obvious owner.
- [ ] Boundaries correspond to real change or trust boundaries.
- [ ] No speculative framework or service layer.
- [ ] The design fits the scale and deployment model of the project.
