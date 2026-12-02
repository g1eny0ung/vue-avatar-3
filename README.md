# vue-avatar-3

[![CI](https://github.com/g1eny0ung/vue-avatar-3/actions/workflows/ci.yaml/badge.svg)](https://github.com/g1eny0ung/vue-avatar-3/actions/workflows/ci.yaml)
[![npm](https://img.shields.io/npm/v/vue-avatar-3)](https://www.npmjs.com/package/vue-avatar-3)
[![License](https://img.shields.io/npm/l/vue-avatar-3)](https://github.com/g1eny0ung/vue-avatar-3/blob/main/LICENSE)

A lightweight avatar component for Vue 3 (`^3.2.0`), with built-in letter avatar fallback. Inspired by [react-avatar](https://github.com/ambassify/react-avatar) and [MUI Avatar](https://mui.com/material-ui/react-avatar/).

Live demo & interactive playground: <https://vue-avatar-3.vercel.app>

## Features

- **Graceful letter fallback**: Shows initials as a loading placeholder and falls back automatically when no `src` is provided or image loading fails.
- **Auto colors & scaling**: Deterministic background color from `name`, automatic light/dark text contrast for hex `bgColor`, and proportional font scaling for any CSS size.
- **Accessible by default**: Falls back `alt` to `name`, applies `role="img"` and `aria-label` on letter avatars, and supports decorative avatars via `alt=""`.
- **TypeScript & SSR ready**: Ships ESM, CJS, and UMD builds with full Vue 3.2+ compatible type declarations.

## Installation

Requires Vue `^3.2.0`.

```bash
# pnpm
pnpm add vue-avatar-3

# npm
npm install vue-avatar-3

# yarn
yarn add vue-avatar-3
```

### CDN (UMD)

You can also use the UMD build directly in the browser via [unpkg](https://unpkg.com/vue-avatar-3) or [jsDelivr](https://cdn.jsdelivr.net/npm/vue-avatar-3). After loading Vue 3, the component is exposed as `window.VueAvatar3`:

```html
<script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>
<script src="https://unpkg.com/vue-avatar-3"></script>
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import Avatar from 'vue-avatar-3'

const src = ref('https://example.com/avatar.png')
const name = ref('Foo Bar')
</script>

<template>
  <Avatar :src="src" :name="name" />
</template>
```

The priority of displaying avatars is as follows:

1. If `src` (or `srcSet`) is set, the image takes priority once loaded.
2. While the image is loading, or if no image source is set or loading fails, `name` is used to generate a letter avatar (controlled by `fallback`).

For more examples (variants, sizes, custom colors, responsive images, and `imgProps`), visit the [interactive documentation](https://vue-avatar-3.vercel.app).

## Props

| Name       | Type                                  | Default      | Description                                                                                                                          |
| ---------- | ------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `src`      | `string`                              | —            | The image source URL.                                                                                                                |
| `alt`      | `string`                              | `name ?? ''` | Accessible `alt` text for the image (also used as `aria-label` on the letter fallback; pass `""` for decorative avatars).            |
| `srcSet`   | `string`                              | —            | The responsive image `srcset` attribute.                                                                                             |
| `sizes`    | `string`                              | —            | The responsive image `sizes` attribute.                                                                                              |
| `imgProps` | `ImgHTMLAttributes`                   | —            | Attributes applied directly to the inner `<img>` element. **Overrides** the top-level image props above.                             |
| `name`     | `string`                              | —            | Name used to generate a letter avatar while loading, when no image is provided, or when loading fails (if `fallback` is `true`).     |
| `bgColor`  | `string`                              | `auto`       | Custom background color for the letter avatar. Use a 3- or 6-digit hex color for automatic light/dark text contrast.                 |
| `size`     | `string \| number`                    | `'40px'`     | Width and height of the avatar. Accepts a number (`px`) or any valid CSS length; letter font size scales proportionally.             |
| `variant`  | `'circular' \| 'rounded' \| 'square'` | `'circular'` | Shape of the avatar container.                                                                                                       |
| `round`    | `string \| number`                    | `'8px'`      | Border radius when `variant` is `'rounded'`. Accepts a number (`px`) or any valid CSS length.                                        |
| `fallback` | `boolean`                             | `true`       | Whether to display the letter avatar while loading, when no image is provided, or when loading fails.                                |

## Credits

This project is inspired by the following projects:

- [react-avatar](https://github.com/ambassify/react-avatar)
- [MUI Avatar](https://mui.com/material-ui/react-avatar/)

## License

Released under the [MIT License](https://github.com/g1eny0ung/vue-avatar-3/blob/main/LICENSE).
