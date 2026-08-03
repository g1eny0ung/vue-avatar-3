# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-08-03

### Added

- Add dedicated ESM, CommonJS, and UMD builds for bundlers, Node.js, and browser `<script>` usage.

### Changed

- **Breaking:** Drop Vue 2 support and require Vue 3.
- Preserve image aspect ratios when fitting images inside avatars.
- Add accessible labels to image and letter avatars.

### Fixed

- Fix server-side rendering support.
- Fix image fallback behavior when image sources or `imgProps` change.
- Fix package exports and TypeScript declarations for ESM, CommonJS, and NodeNext consumers.

## [0.3.1] - 2023-08-07

### Fixed

- Fix the image overflow problem.

## [0.3.0] - 2023-08-07

### Changed

- Now if `bgColor` is provided, the text color (black or white) will be automatically determined.

## [0.2.4] - 2023-03-26

### Changed

- Update types and dev dependencies.

## [0.2.2] - 2022-01-08

### Changed

- Describe the priority of displaying avatars.

## [0.2.1] - 2022-12-02

### Fixed

- Handle single-word names correctly.

## [0.2.0] - 2022-11-30

The first version.
