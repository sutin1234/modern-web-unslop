# TypeScript

## Goal

Use types to express real contracts and make invalid states harder to represent.
Types do not replace runtime validation of untrusted data.

## Rules

- Enable `strict` where project constraints permit.
- Prefer `unknown` over `any` at uncertain boundaries, then narrow it.
- Avoid `as` assertions when control-flow narrowing or validation can establish
  the type safely.
- Avoid non-null assertions unless a documented invariant makes them safe.
- Prefer discriminated unions for state machines and mutually exclusive states.
- Use `readonly` when mutation is not part of the contract.
- Keep generic types only when they express useful relationships.
- Avoid overcomplicated conditional and mapped types that obscure the API.
- Avoid broad string index signatures when a finite key set is known.
- Use `satisfies` when validating an expression against a type while preserving
  its inferred specificity.
- Distinguish optional values from nullable values intentionally.

## Runtime boundaries

Use schema validation or explicit parsing for:
- API payloads.
- Form submissions.
- Environment variables.
- External configuration.
- Persisted browser or server data.
- Third-party SDK responses when their types are incomplete or untrusted.

Do not cast parsed JSON directly to a domain type.

## Type review

- Does the type describe the actual runtime value?
- Can impossible combinations be removed?
- Are optional and nullable semantics clear?
- Are casts justified by validated invariants?
- Are public function inputs and outputs understandable?
- Is a complex generic genuinely improving reuse?
