# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.1.2] - 2026-12-03

### Fixed

- Ignore late `load` and `error` events from previous `<img>` elements when avatar sources change rapidly, and prevent deferred cached-image checks from overwriting already-settled load state.
- Keep the `<img>` element mounted (hidden and `aria-hidden="true"`) after load failure so responsive `srcSet` / `sizes` images can recover when a valid candidate is selected later.
- Preserve accessible fallback labels (`role="img"`, `aria-labelledby`, and `aria-label`) when an image fails without `name` or with `:fallback="false"`, and respect custom `imgProps` `aria-labelledby`, `aria-label`, and `aria-hidden` attributes.
- Augment `ImageOptions` with `loading` and `referrerpolicy` for Vue 3.2.0+ type compatibility and isolate the Vue 3.2 type-check harness from the workspace's Vue version.
- Switch automatic letter contrast calculation to WCAG 2.1 relative luminance and extract initials by grapheme cluster (`Intl.Segmenter`) to preserve combining diacritics and compound emojis.
- Update package `README.md` with the live documentation site URL and updated props documentation.

## [1.1.1] - 2026-12-02

### Fixed

- Emit Vue 3.2-compatible ESM (`.d.ts`) and CommonJS (`.d.cts`) type declarations and verify them against both the current Vue version and Vue 3.2.47.
- Move initials `font-size` and `line-height` onto an inner `<span>` so `em`-based `size` and `round` values resolve against the parent font size.
- Add `aria-hidden="true"` to the initials element so decorative avatars (`alt=""`) and loading image fallbacks do not expose initials to the accessibility tree.

## [1.1.0] - 2026-12-02

### Added

- Add automated npm Trusted Publishing (OIDC) and GitHub Release workflow triggered by `v*` tags.

### Changed

- Scale letter avatar font size proportionally with `size` and set `line-height: 1`.
- Show the letter avatar as a placeholder while the image is loading and clear it along with `bgColor` once loaded.
- Tighten `peerDependencies.vue` to `^3.2.0` to match compiled runtime helpers.
- Update development dependencies.

### Fixed

- Bundle self-contained ESM (`.d.ts`) and CommonJS (`.d.cts`) type declarations matching runtime exports and `NodeNext` resolution.
- Fall back to the letter avatar on mount/hydration when the image already failed before mounting.
- Ignore whitespace-only `src` / `srcset` values and respect decorative `alt=""` on letter avatars.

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
