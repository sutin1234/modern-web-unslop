# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.11] - 2026-12-10

### Fixed

- `.github/workflows/publish-npm.yml`: the publish job declares
  `environment: NPM_TOKEN`, so GitHub exposes the environment secret and
  `Require an npm token` no longer fails on push to `main`.
- `.github/workflows/publish-npm.yml`: a failed `npm publish` no longer reports
  success. The registry fallback ended with an `echo`, which masked the exit
  code of the previous check.
- `.github/workflows/publish-npm.yml`: the job rejects an `NPM_TOKEN` stored as
  a variable and explains how to move it to environment or repository secrets.

### Added

- `.github/workflows/publish-npm.yml`: when `npm publish` fails, the npm error
  lines are surfaced as workflow annotations, so the cause is visible without
  downloading the run log.

### Changed

- `README.md`: documents the environment-based `NPM_TOKEN` setup, that it must
  be a secret rather than a variable, and what happens when it is missing.
- `README.md`: install pins point at `1.0.11`.
- `modern-web-unslop@1.0.11` was published to npm by GitHub Actions on push to
  `main`.

## [1.0.10] - 2026-12-10

### Added

- `references/solidjs.md`: signals, memos, effects, props, control flow,
  stores, context, SolidStart SSR, performance, and a review checklist.
- `SKILL.md`: a SolidJS quality section and description triggers.
- `README.md`: SolidJS reference row, compatibility row, and use case.
- `.github/workflows/publish-npm.yml`: publishes to npm on push to `main` or
  manual dispatch, skips versions already on npm, and verifies the write
  endpoint before treating a failed publish as an error.
- `test/package.test.mjs`: checks the publish artifact, required files, and
  version references in the README and changelog.

### Changed

- `package.json`: `npm run lint`, `npm test`, and `prepublishOnly` now gate
  publishing on lint and tests.
- `README.md`: reference count is 26 and install pins point at `1.0.10`.

## [1.0.9] - 2026-12-10

### Added

- First real npm tarball of the skill (`modern-web-unslop@1.0.9`) with
  `SKILL.md`, `references/`, `templates/`, and `assets/`. The registry
  previously held only the `0.0.0-stage` placeholder.

### Changed

- `package.json`: bumped to `1.0.9` so the first npm publish does not collide
  with the earlier `1.0.8` staging attempt.
- `README.md`: the npm package link is no longer marked "staged, awaiting 2FA
  approval", the version pins point at `1.0.9`, and the changelog example uses
  the current version.
- `CHANGELOG.md`: added missing `1.0.8` and `1.0.9` compare links and fixed the
  `1.0.7` link that pointed at `HEAD`.

## [1.0.8] - 2026-12-09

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
  `npm install -D modern-web-unslop skills` and `npx skills sync`, the package in
  the repository tree, and a package link.

### Changed

- `scripts/publish.mjs`: uses `NPM_TOKEN` from the environment (overriding
  `~/.npmrc` through a temporary userconfig) so publishing works without an
  interactive 2FA prompt; `NPM_REGISTRY` overrides the target registry.
- `README.md`: npm install docs are live (pending notice and placeholder
  warning removed), installation subsections renumbered, and version pins
  updated to `1.0.8`.
- First public npm release. `1.0.7` was staged by a 2FA publish attempt but
  never published; the version was bumped to `1.0.8` to clear the staged
  version conflict.

## [1.0.7] - 2026-12-09

### Added

- First npm packaging attempt: `package.json`, an npm install path in the
  README, and the release, changelog, README, and publish scripts.

### Changed

- `README.md`: npm publication marked as pending 2FA approval.

### Notes

- The publish was staged by a 2FA challenge and never released, so `1.0.8`
  superseded it while keeping the same packaging work.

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

[1.0.11]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.10...v1.0.11
[1.0.10]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.9...v1.0.10
[1.0.9]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.8...v1.0.9
[1.0.8]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.7...v1.0.8
[1.0.7]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.6...v1.0.7
[1.0.6]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.5...v1.0.6
[1.0.5]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.4...v1.0.5
[1.0.4]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/sutin1234/modern-web-unslop/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/sutin1234/modern-web-unslop/releases/tag/v1.0.0
