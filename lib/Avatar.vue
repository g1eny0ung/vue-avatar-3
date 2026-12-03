<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import type { AvatarProps, ImageOptions } from './types'
import { stringAvatar, pickTextColorBasedOnBgColorSimple } from './utils'

const props = withDefaults(defineProps<AvatarProps>(), {
  variant: 'circular',
  fallback: true,
})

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

let loadVersion = 0

function setImageRef(el: unknown) {
  if (el && typeof el === 'object' && 'complete' in el) {
    image.value = el as HTMLImageElement
  } else if (!el && !image.value?.isConnected) {
    image.value = undefined
  }
}

function handleImageLoad(event?: Event) {
  if (event && event.currentTarget !== image.value) {
    return
  }
  loaded.value = true
  hasError.value = false
}

function handleImageError(event?: Event) {
  if (event && event.currentTarget !== image.value) {
    return
  }
  loaded.value = false
  hasError.value = true
}

function syncCachedImage(version = loadVersion) {
  if (
    version !== loadVersion ||
    loaded.value ||
    hasError.value ||
    !hasImageSource.value ||
    !image.value?.complete
  ) {
    return
  }

  if (image.value.naturalWidth > 0) {
    handleImageLoad()
  } else {
    handleImageError()
  }
}

watch(imageKey, () => {
  const currentVersion = ++loadVersion
  loaded.value = false
  hasError.value = false
  void nextTick().then(() => syncCachedImage(currentVersion))
})
onMounted(() => syncCachedImage())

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
const isImageAriaHidden = computed(() => {
  const ariaHidden = imageProps.value['aria-hidden']
  return ariaHidden === true || ariaHidden === 'true'
})
const fallbackLabelledBy = computed(() => {
  const ariaLabelledBy = imageProps.value['aria-labelledby']
  return typeof ariaLabelledBy === 'string' && ariaLabelledBy.trim()
    ? ariaLabelledBy
    : undefined
})
const fallbackLabel = computed(() => {
  const ariaLabel = imageProps.value['aria-label']
  if (typeof ariaLabel === 'string') {
    return ariaLabel
  }

  return imageProps.value.alt ?? ''
})
const hasFallbackRole = computed(
  () =>
    !showImage.value &&
    !isImageAriaHidden.value &&
    Boolean(fallbackLabelledBy.value || fallbackLabel.value),
)
const imgAriaHidden = computed(() =>
  hasError.value ? 'true' : imageProps.value['aria-hidden'],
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
    :aria-labelledby="hasFallbackRole ? fallbackLabelledBy : undefined"
    :aria-label="
      hasFallbackRole && !fallbackLabelledBy ? fallbackLabel : undefined
    "
    :style="{
      position: 'relative',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexShrink: 0,
      width: size,
      height: size,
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
    <span
      v-if="showStringAvatar"
      aria-hidden="true"
      :style="{
        fontSize,
        lineHeight: 1,
      }"
    >
      {{ stringAvatarComputed && stringAvatarComputed.children }}
    </span>
    <img
      v-if="hasImageSource"
      :key="imageKey"
      :ref="setImageRef"
      :style="{
        position: 'absolute',
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        opacity: loaded && !hasError ? 1 : 0,
        pointerEvents: loaded && !hasError ? undefined : 'none',
        color: 'transparent', // Hide alt text.
      }"
      v-bind="imageProps"
      :aria-hidden="imgAriaHidden"
      @load="handleImageLoad"
      @error="handleImageError"
    />
  </div>
</template>
