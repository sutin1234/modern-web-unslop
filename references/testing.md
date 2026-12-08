# Testing

## Goal

Tests should provide confidence in behavior, not merely increase coverage numbers.

## Test selection

- Unit-test pure logic and meaningful domain rules.
- Integration-test boundaries between modules and services.
- End-to-end test critical user journeys and high-risk interactions.
- Prefer the narrowest test level that gives reliable confidence.
- Avoid testing framework internals or trivial getters.

## Test quality

- Name tests by behavior and expected outcome.
- Arrange, act, and assert clearly.
- Use representative data and meaningful edge cases.
- Keep tests deterministic; control time, randomness, and external services.
- Mock network, filesystem, and other external boundaries when appropriate.
- Avoid mocking internal functions so heavily that the test only verifies the mocks.
- Assert user-visible outcomes or public contracts.
- Ensure a test would fail if the protected behavior regressed.

## Svelte and browser UI

- Test accessible interaction paths, not only component internals.
- Cover loading, empty, success, error, and disabled states where relevant.
- Verify keyboard behavior for custom controls.
- Use browser-level tests for navigation, forms, and integrated workflows.

## Test hygiene

- Avoid arbitrary sleeps; wait for observable conditions.
- Avoid order-dependent tests and shared mutable fixtures.
- Keep fixtures small and understandable.
- Remove flaky tests at their source rather than retrying indefinitely.
- Report skipped or unavailable checks honestly.

## Review checklist

- [ ] Tests cover meaningful behavior.
- [ ] Edge cases are represented.
- [ ] Tests are deterministic.
- [ ] Mocks are limited to boundaries.
- [ ] Assertions verify outcomes.
- [ ] The relevant test command was actually executed.
