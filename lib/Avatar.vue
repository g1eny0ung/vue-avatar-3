<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import type { ImageOptions } from './types'
import { stringAvatar, pickTextColorBasedOnBgColorSimple } from './utils'

const props = withDefaults(
  defineProps<{
    srcSet?: ImageOptions['srcset']
    sizes?: ImageOptions['sizes']
    src?: ImageOptions['src']
    alt?: ImageOptions['alt']
    imgProps?: ImageOptions
    name?: string
    bgColor?: string
    size?: string | number
    variant?: 'circular' | 'rounded' | 'square'
    round?: string | number
    fallback?: boolean
  }>(),
  {
    variant: 'circular',
    fallback: true,
  },
)

const image = ref<HTMLImageElement>()
const loaded = ref(false)
const hasError = ref(false)

const imageProps = computed<ImageOptions>(() => ({
  srcset: props.srcSet,
  sizes: props.sizes,
  src: props.src,
  alt: props.alt ?? props.name ?? '',
  ...(props.imgProps ?? {}),
}))
const hasImageSource = computed(() =>
  Boolean(imageProps.value.src?.trim() || imageProps.value.srcset?.trim()),
)
const imageKey = computed(() =>
  JSON.stringify([
    imageProps.value.src,
    imageProps.value.srcset,
    imageProps.value.sizes,
    imageProps.value.crossorigin,
    imageProps.value.referrerpolicy,
  ]),
)

function handleImageLoad() {
  loaded.value = true
  hasError.value = false
}

function handleImageError() {
  loaded.value = false
  hasError.value = true
}

function syncCachedImage() {
  if (!hasImageSource.value || !image.value?.complete) {
    return
  }

  if (image.value.naturalWidth > 0) {
    handleImageLoad()
  } else {
    handleImageError()
  }
}

watch(imageKey, () => {
  loaded.value = false
  hasError.value = false
  void nextTick().then(syncCachedImage)
})
onMounted(syncCachedImage)

const stringAvatarComputed = computed(() =>
  props.name ? stringAvatar(props.name) : undefined,
)
const showImage = computed(() => hasImageSource.value && !hasError.value)
const showStringAvatar = computed(
  () =>
    props.fallback &&
    Boolean(stringAvatarComputed.value?.children) &&
    (!showImage.value || !loaded.value),
)
const hasFallbackRole = computed(
  () =>
    showStringAvatar.value && !showImage.value && Boolean(imageProps.value.alt),
)

function toCssSize(value: string | number | undefined, fallback: string) {
  if (value === undefined || value === '') {
    return fallback
  }

  return typeof value === 'string' ? value : `${value}px`
}

const size = computed(() => toCssSize(props.size, '40px'))
const fontSize = computed(() => `calc(${size.value} * 0.4)`)
const borderRadius = computed(() => {
  if (props.variant === 'circular') {
    return '50%'
  }
  if (props.variant === 'rounded') {
    return toCssSize(props.round, '8px')
  }

  return undefined
})
</script>

<template>
  <div
    :role="hasFallbackRole ? 'img' : undefined"
    :aria-label="hasFallbackRole ? imageProps.alt : undefined"
    :style="{
      position: 'relative',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexShrink: 0,
      width: size,
      height: size,
      fontSize,
      lineHeight: 1,
      backgroundColor: showStringAvatar
        ? bgColor || stringAvatarComputed?.bgColor
        : undefined,
      color: showStringAvatar
        ? bgColor
          ? pickTextColorBasedOnBgColorSimple(bgColor)
          : stringAvatarComputed?.textColor
        : undefined,
      borderRadius,
      overflow: 'hidden',
      userSelect: 'none',
    }"
  >
    <template v-if="showStringAvatar">
      {{ stringAvatarComputed && stringAvatarComputed.children }}
    </template>
    <img
      v-if="showImage"
      :key="imageKey"
      ref="image"
      :style="{
        position: 'absolute',
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        opacity: loaded ? 1 : 0,
        color: 'transparent', // Hide alt text.
      }"
      v-bind="imageProps"
      @load="handleImageLoad"
      @error="handleImageError"
    />
  </div>
</template>
