# ESLint

## First rule: verify the version and configuration format

Inspect `package.json`, the lockfile, the existing ESLint config, and the lint
script before changing anything. Confirm the installed ESLint major version and
whether the project uses flat config (`eslint.config.*`) or the legacy
`.eslintrc`. Flat config is the default from ESLint v9 onward. Do not migrate
configuration, rewrite rules, or add plugins as a side effect of an unrelated
task.

## Configuration

- Keep one authoritative config in the format the installed version expects.
- Prefer `defineConfig` from `eslint/config` when the installed version
  supports it, and scope configs with `files` instead of relying on implicit
  globals.
- Extend the framework's official config rather than reimplementing its rules:
  typescript-eslint, eslint-plugin-svelte, eslint-plugin-vue, angular-eslint,
  eslint-plugin-react-hooks, and the framework's Next.js config.
- Let Prettier own formatting. Add `eslint-config-prettier` last so stylistic
  rules do not fight the formatter, and do not re-enable core formatting rules.
- Do not duplicate checks the TypeScript compiler already performs. Disable
  `no-undef` and core `no-unused-vars` for TypeScript files in favor of the
  typescript-eslint equivalents.
- Enable type-aware linting only when the value justifies the cost. Use
  `recommendedTypeChecked` with `parserOptions.projectService: true` and a
  correct `tsconfigRootDir`.
- Pin plugin and parser versions compatible with the installed ESLint major.
- Keep ignore patterns in the config's `ignores` (or `.eslintignore` only when
  the installed version still supports it) and exclude build output, generated
  code, and dependencies.
- Prefer a small set of high-value rules over a large config the team will not
  maintain. Do not enable rules the project does not intend to follow.

## Rules worth enforcing

Correctness and async safety:
- `no-floating-promises`
- `no-misused-promises`
- `await-thenable`
- `no-unnecessary-condition` where it does not create noise
- `eqeqeq`, `no-var`, `prefer-const`, `no-debugger`

Type safety:
- `no-explicit-any` as a warning during migration, error once the codebase is
  clean.
- `no-unsafe-assignment`, `no-unsafe-call`, `no-unsafe-member-access`,
  `no-unsafe-return`, `no-unsafe-argument` when typed linting is enabled.
- `no-non-null-assertion` and `no-unnecessary-type-assertion`.
- `consistent-type-imports` when it matches the project's import style.

Framework correctness:
- Hooks rules for React, Vue, or Svelte according to the installed plugin.
- Accessibility rules from the framework plugin where they exist; treat them
  as a baseline, not as proof of accessibility.
- Next.js, Angular, or Analog-specific rules only from their official configs.

Maintainability, used sparingly:
- `no-console` with an allow-list for intentional logging.
- `max-params` or complexity limits only when the team agrees on thresholds.
- `no-restricted-imports` to protect real module boundaries, not preferences.

## Rules and patterns to avoid

- Core stylistic rules such as `indent`, `semi`, `quotes`, and
  `comma-dangle`; formatting belongs to Prettier or `@stylistic`.
- Re-enabling rules that `eslint-config-prettier` disabled.
- Broad `eslint-disable` at the top of files or in shared config to silence
  real findings.
- Rules that duplicate TypeScript errors and produce conflicting messages.
- Aggressive rules added without a migration plan; they create noise and get
  disabled wholesale.

## Suppressions and rollout

- Use line-level or next-line disables with a short reason, and remove them
  when the underlying issue is fixed.
- Do not weaken the config just to make CI pass; fix the code or document the
  exception.
- Adopt strict rules incrementally: warn first, fix findings, then promote to
  error. Keep `--max-warnings=0` only when warnings are actionable.
- Run `--fix` and review the diff. Keep formatting-only and behavior changes
  in separate commits.
- Lint changed files locally for speed; run the full lint in CI.

## Review checklist

- [ ] The installed ESLint version and config format were verified.
- [ ] Framework configs are extended rather than reimplemented.
- [ ] Formatting is delegated to Prettier, with conflicts disabled.
- [ ] Type-aware rules are enabled only where the project supports them.
- [ ] Suppressions are targeted and explained.
- [ ] New rules come with a migration or warning strategy.
- [ ] The lint command was actually executed and its result reported.
