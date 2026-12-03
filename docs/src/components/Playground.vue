<script setup lang="ts">
import { computed, ref } from 'vue'
import Avatar from 'vue-avatar-3'
import CodeBlock from './CodeBlock.vue'

type Variant = 'circular' | 'rounded' | 'square'

const name = ref('Alex Rivera')
const src = ref('/avatars/alex.svg')
const size = ref(72)
const variant = ref<Variant>('circular')
const round = ref(12)
const useCustomBg = ref(false)
const bgColor = ref('#059669')
const fallback = ref(true)

const srcPresets = [
  { label: 'Alex', value: '/avatars/alex.svg' },
  { label: 'Maya', value: '/avatars/maya.svg' },
  { label: 'Broken URL', value: '/avatars/missing-image.png' },
  { label: 'None', value: '' },
]

const variants: Variant[] = ['circular', 'rounded', 'square']

const activeBgColor = computed(() =>
  useCustomBg.value ? bgColor.value : undefined,
)

function escapeAttrValue(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

const generatedCode = computed(() => {
  const attrs: string[] = []

  if (src.value.trim()) {
    attrs.push(`src="${escapeAttrValue(src.value.trim())}"`)
  }
  if (name.value.trim()) {
    attrs.push(`name="${escapeAttrValue(name.value.trim())}"`)
  }
  if (size.value !== 40) {
    attrs.push(`:size="${size.value}"`)
  }
  if (variant.value !== 'circular') {
    attrs.push(`variant="${variant.value}"`)
  }
  if (variant.value === 'rounded' && round.value !== 8) {
    attrs.push(`:round="${round.value}"`)
  }
  if (useCustomBg.value && bgColor.value.trim()) {
    attrs.push(`bg-color="${escapeAttrValue(bgColor.value.trim())}"`)
  }
  if (!fallback.value) {
    attrs.push(`:fallback="false"`)
  }

  if (attrs.length === 0) {
    return '<Avatar />'
  }

  if (attrs.length <= 2) {
    return `<Avatar ${attrs.join(' ')} />`
  }

  return `<Avatar\n  ${attrs.join('\n  ')}\n/>`
})

const previewSummary = computed(() => {
  const parts = [`${size.value}px`, variant.value]
  if (variant.value === 'rounded') {
    parts.push(`round ${round.value}px`)
  }
  if (useCustomBg.value) {
    parts.push(bgColor.value)
  }
  return parts.join(' · ')
})
</script>

<template>
  <section id="playground" class="section">
    <div class="section-header">
      <h2 class="section-title">Interactive Playground</h2>
      <p class="section-desc">
        Adjust props live to inspect image loading, letter fallback, auto
        contrast, and shape options.
      </p>
    </div>

    <div class="card">
      <div class="playground-grid">
        <div class="playground-preview">
          <div class="playground-canvas">
            <Avatar
              :src="src || undefined"
              :name="name || undefined"
              :size="size"
              :variant="variant"
              :round="variant === 'rounded' ? round : undefined"
              :bg-color="activeBgColor"
              :fallback="fallback"
            />
            <div class="playground-meta">
              <span>{{ previewSummary }}</span>
            </div>
          </div>

          <CodeBlock :code="generatedCode" label="Live Template" />
        </div>

        <div class="playground-controls">
          <div class="control-group">
            <label class="control-label-row" for="pg-name">
              <span>name</span>
              <span class="control-value">letter fallback</span>
            </label>
            <input
              id="pg-name"
              v-model="name"
              type="text"
              class="text-input"
              placeholder="e.g. Alex Rivera"
            />
          </div>

          <div class="control-group">
            <label class="control-label-row" for="pg-src">
              <span>src</span>
              <span class="control-value">image source</span>
            </label>
            <input
              id="pg-src"
              v-model="src"
              type="text"
              class="text-input"
              placeholder="https://... or leave empty"
            />
            <div class="preset-row">
              <button
                v-for="preset in srcPresets"
                :key="preset.label"
                type="button"
                class="preset-chip"
                :class="{ active: src === preset.value }"
                @click="src = preset.value"
              >
                {{ preset.label }}
              </button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>variant</span>
            </div>
            <div class="segmented" role="group" aria-label="Avatar variant">
              <button
                v-for="item in variants"
                :key="item"
                type="button"
                class="segmented-btn"
                :class="{ active: variant === item }"
                @click="variant = item"
              >
                {{ item }}
              </button>
            </div>
          </div>

          <div class="control-group">
            <label class="control-label-row" for="pg-size">
              <span>size</span>
              <span class="control-value">{{ size }}px</span>
            </label>
            <input
              id="pg-size"
              v-model.number="size"
              type="range"
              min="24"
              max="120"
              step="2"
              class="range-input"
            />
          </div>

          <div v-if="variant === 'rounded'" class="control-group">
            <label class="control-label-row" for="pg-round">
              <span>round</span>
              <span class="control-value">{{ round }}px</span>
            </label>
            <input
              id="pg-round"
              v-model.number="round"
              type="range"
              min="0"
              max="36"
              step="1"
              class="range-input"
            />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>bgColor</span>
              <div class="preset-row">
                <button
                  type="button"
                  class="preset-chip"
                  :class="{ active: !useCustomBg }"
                  @click="useCustomBg = false"
                >
                  Auto
                </button>
                <button
                  type="button"
                  class="preset-chip"
                  :class="{ active: useCustomBg }"
                  @click="useCustomBg = true"
                >
                  Custom
                </button>
              </div>
            </div>
            <div v-if="useCustomBg" class="color-row">
              <input
                v-model="bgColor"
                type="color"
                class="color-picker"
                aria-label="Pick background color"
              />
              <input
                v-model="bgColor"
                type="text"
                class="text-input"
                placeholder="#059669"
                aria-label="Hex background color"
              />
            </div>
          </div>

          <div class="toggle-row">
            <div>
              <div class="control-label-row">
                <span>fallback</span>
              </div>
            </div>
            <button
              id="pg-fallback"
              type="button"
              role="switch"
              class="switch"
              :aria-checked="fallback"
              aria-label="Toggle letter fallback"
              @click="fallback = !fallback"
            >
              <span class="switch-thumb" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
