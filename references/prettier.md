# Prettier

## First rule: verify the version and configuration

Inspect `package.json`, the lockfile, the existing Prettier config, and the
format scripts before changing formatting. Confirm the installed major version,
the config file in use, and whether editor or pre-commit integration exists.
Prettier 3 changed defaults such as `trailingComma` to `all`; do not assume
older defaults. Never reformat the whole repository as a side effect of an
unrelated change.

## Configuration

- Keep one config file and commit it. Supported formats include
  `.prettierrc`, `prettier.config.js`, and ESM variants.
- Prefer a small config. Choose values once and let Prettier enforce them.
- Common options worth deciding deliberately:
  - `printWidth` (default 80; it is a wrapping target, not a hard maximum).
  - `tabWidth` and `useTabs`.
  - `semi` and `singleQuote`.
  - `trailingComma` (default `all` in v3).
  - `arrowParens`, `bracketSpacing`, and `endOfLine` (`lf` for portable
    repositories).
  - `proseWrap` for Markdown.
- Add framework plugins only when the project contains those file types:
  Svelte, Vue, Angular templates, Astro, or Tailwind class sorting. Verify that
  each plugin supports the installed Prettier version.
- Respect `.editorconfig` where it exists, but do not duplicate the same
  settings in two places without a reason.
- Maintain `.prettierignore` for build output, generated files, coverage,
  lockfiles, and vendored code.
- Let Prettier own formatting and ESLint own semantics. Use
  `eslint-config-prettier` to remove conflicting ESLint rules.

## Workflow

- Format changed files with `prettier --write`; use `prettier --check .` in CI
  with the version pinned by the lockfile.
- Review the formatting diff. Large unrelated reflows hide real changes and
  should be a separate commit.
- Prefer editor format-on-save and a pre-commit hook so formatting never
  becomes a review topic.
- Use `prettier-ignore` only for generated content or intentional layout that
  Prettier would destroy, and add a short reason.
- Do not fight the formatter with hand alignment, manual wrapping, or disabled
  rules. If a style is genuinely required, change the config instead.
- Keep formatting commits separate from behavior changes so reviewers can see
  both clearly.

## Review checklist

- [ ] The installed Prettier version and config were verified.
- [ ] The config is small, committed, and consistent with project conventions.
- [ ] Framework plugins match the file types actually present.
- [ ] `.prettierignore` excludes generated and build output.
- [ ] Formatting and linting responsibilities do not conflict.
- [ ] Only relevant files were reformatted.
- [ ] The format check command was actually executed and its result reported.
