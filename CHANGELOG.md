# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.7] - Pending

> npm publication is staged and awaiting 2FA approval. The Git tag is created
> after the package is live.

### Added

- `scripts/update-readme.mjs`, `scripts/update-changelog.mjs`,
  `scripts/release.mjs`, and `scripts/publish.mjs`, plus `npm run` entries
  that sync README counts and version pins, build changelog sections from
  commits, cut a release (bump, commit, tag, push), and publish to npm with
  preflight checks.
- `package.json`, packaging the skill for npm as `modern-web-unslop` with
  `SKILL.md`, `references/`, `templates/`, `assets/`, `README.md`,
  `CHANGELOG.md`, and `LICENSE`.
- `README.md`: an npm installation path using
  `npm install -D modern-web-unslop skills` and `npx skills sync` (marked
  pending until publication), the package in the repository tree, and a package
  link.

### Changed

- `scripts/publish.mjs`: uses `NPM_TOKEN` from the environment (overriding
  `~/.npmrc` through a temporary userconfig) so publishing works without an
  interactive 2FA prompt; `NPM_REGISTRY` overrides the target registry.
- `README.md`: installation subsections renumbered and the pinning example
  kept at `v1.0.6` until the npm package is live.
- Fix release script when a step inherits stdio
- Add release, changelog, README, and publish scripts
- Mark npm publication as pending 2FA approval
- Add npm package metadata and install path

## [1.0.6] - 2026-12-09

### Added

- `scripts/scan-prompt-injection.mjs`, a Node-only scanner for instruction
  overrides, hidden behavior, secret exfiltration, remote instructions,
  invisible or confusable characters, hidden CSS, and broad tool grants in
  `SKILL.md` frontmatter.
- `.github/workflows/prompt-injection-scan.yml`, running the scanner on pull
  requests that touch skill content and on every push to `main`.

### Changed

- `README.md`: prompt injection badge, workflow and scanner in the repository
  tree, a prompt injection section, and the pinning example updated to `v1.0.6`.

## [1.0.5] - 2026-12-09

### Added

- `scripts/scan-danger.mjs`, a Node-only scanner for committed secrets,
  dangerous commands in scripts and Markdown code blocks, unpinned actions, and
  risky workflow patterns.
- `.github/workflows/security-scan.yml`, running the scanner, gitleaks, zizmor,
  and CodeQL on push, pull request, a weekly schedule, and manual dispatch.

### Changed

- `.github/workflows/validate-skill.yml`: actions pinned to full commit SHAs,
  checkout credentials disabled, and the dangerous content scan added.
- `README.md`: security badge, workflow and scanner in the repository tree, a
  security section, and the pinning example updated to `v1.0.5`.

## [1.0.4] - 2026-12-09

### Added

- `references/i18n-rtl.md` covering ICU messages, `Intl` formatting, locale
  routing, document language and direction, RTL layout, bidi text, forms, and
  localization testing.
- `SKILL.md`: an internationalization and RTL quality section.
- `README.md`: the new reference, a compatibility row, and a use case for
  auditing localization.

### Changed

- `SKILL.md`: the description now triggers on localization work.
- `README.md`: reference count and pinning example updated to `v1.0.4`.

## [1.0.3] - 2026-12-09

### Added

- `references/seo-metadata.md` covering titles and descriptions, canonical URLs,
  indexing control, social preview, structured data, sitemaps and robots, and
  server rendering across frameworks.
- `SKILL.md`: an SEO and metadata quality section.
- `README.md`: SEO and metadata reference, compatibility row, and a use case for
  auditing metadata.

### Changed

- `SKILL.md`: the description now triggers on search metadata work.
- `README.md`: reference count and pinning example updated to `v1.0.3`.

## [1.0.2] - 2026-12-09

### Added

- `references/ux-writing.md` covering labels, error copy, empty states,
  confirmations, tone, and localization-friendly writing.
- `references/ui-states.md` covering idle, loading, empty, success, error,
  offline, stale, and pending states, including accessibility requirements.
- `SKILL.md`: task sizing for Quick, Standard, Audit, and Verify work, plus
  explicit conditions for stopping to ask.
- `README.md`: task sizing table, UX writing and UI states references, and a
  use case for auditing copy and UI states.
- `CHANGELOG.md` and a link from the README so pinned versions have visible
  history.

### Changed

- `SKILL.md`: UX writing and UI states now have dedicated quality sections.
- `README.md`: pinning example updated to `v1.0.2`.

## [1.0.1] - 2026-12-08

### Changed

- `SKILL.md`: forms now have a dedicated quality section covering real form
  submission, labels and autocomplete, server-authoritative validation, error
  association and focus, preserving user input, server-side duplicate-submission
  protection, and pending/success/failure states.
- `SKILL.md`: the Verify workflow now starts from `templates/verify.spec.ts`,
  asserts user-visible behavior, checks console errors and failed requests,
  keeps screenshots temporary, and deletes generated artifacts.
- `SKILL.md`: the skill description now triggers on forms, accessibility, and UI
  verification in addition to implementation, review, and audit work.
- `README.md`: pinning example updated to `v1.0.1`.

## [1.0.0] - 2026-12-08

### Added

- Initial public release of the `modern-web-unslop` skill.
- Five-step workflow: Discover, Plan, Implement, Review, Verify.
- 21 reference documents covering code quality, architecture, anti-patterns,
  project discovery, security auditing, ESLint, Prettier, TypeScript, Svelte 5,
  SvelteKit, React, Next.js, Vue, Angular, AnalogJS, modern CSS, accessibility,
  forms, web performance, testing, and Playwright verification.
- Five templates: audit report, completion report, review report, verification
  report, and Playwright verification scaffold.
- MIT license.
- `scripts/check-skill.mjs` and a GitHub Actions workflow that validate
  frontmatter, relative links, reference and template counts, and README
  coverage on every push and pull request.
- README with installation paths for OpenCode, Claude Code, project scope,
  `npx skills add`, manual copy, and agents without skill support.

[1.0.7]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.6...HEAD
[1.0.6]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.5...v1.0.6
[1.0.5]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.4...v1.0.5
[1.0.4]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/sutin1234/modern-web-unslop/releases/tag/v1.0.0
