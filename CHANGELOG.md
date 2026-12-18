# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.3] - 2026-12-18

### Changed

- Updated npm dependencies within their declared ranges (`npm update`),
  keeping the previously pinned cssnano chain (no new advisories).
- Updated `johnbillion/wp-compat` to 3.2.0.

## [0.1.2] - 2026-12-16

### Changed

- Updated the npm lockfile (`npm audit fix`): `@php-wasm/*` 3.1.68 to 3.1.71,
  which clears the high-severity `ws` advisories.
- Downgraded the cssnano chain to the last non-vulnerable releases
  (build-time only; `npm run build` passes).
- Pinned every GitHub Actions workflow step to a full commit SHA with a
  version comment, so a moved tag cannot change what CI runs.
- Allowed repeated headings under different parents in markdownlint
  (MD024 `siblings_only`) so Keep-a-Changelog sections lint cleanly.

## [0.1.1] - 2026-12-09

### Changed

- Updated the WordPress toolchain and other npm dependencies to their current
  versions, and regenerated `package-lock.json`.
- Updated PHPCS dependencies and added the PHPStan WordPress extension so
  `composer lint` and `composer phpstan` run cleanly.
- Consolidated and repaired the GitHub Actions workflows: fixed invalid YAML,
  removed `|| true` lint steps, updated actions and Node.js to 26, and removed
  redundant workflows.
- Added a Dependabot configuration for npm, Composer and GitHub Actions.

### Fixed

- Restored a working ESLint, Stylelint and Jest configuration.
- Added missing Jest setup and block component tests.

## [0.1.0] - 2025-10-13

### Added

- Initial release of the Copyright Date Block.
