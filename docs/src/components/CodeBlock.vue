<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    code: string
    label?: string
  }>(),
  {
    label: 'Vue',
  },
)

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    // Fallback ignored when clipboard API is unavailable
  }
}

function escapeHtml(input: string) {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

const highlighted = computed(() => {
  const escaped = escapeHtml(props.code)
  // Tokenize comments, strings, tags, and Vue attributes cleanly in a single pass
  return escaped.replace(
    /(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?[A-Za-z][A-Za-z0-9-]*)|(\/?&gt;)|([:@]?[a-zA-Z][a-zA-Z0-9-]*)(=)|(&quot;[^&]*?&quot;|"[^"]*?"|'[^']*?')/g,
    (
      match,
      comment: string | undefined,
      tag: string | undefined,
      tagClose: string | undefined,
      attr: string | undefined,
      eq: string | undefined,
      str: string | undefined,
    ) => {
      if (comment) return `<span class="tok-comment">${comment}</span>`
      if (tag) return `<span class="tok-tag">${tag}</span>`
      if (tagClose) return `<span class="tok-tag">${tagClose}</span>`
      if (attr && eq) return `<span class="tok-attr">${attr}</span>${eq}`
      if (str) return `<span class="tok-str">${str}</span>`
      return match
    },
  )
})
</script>

<template>
  <div class="code-block">
    <div class="code-block-header">
      <span>{{ label }}</span>
      <button
        type="button"
        class="copy-btn"
        :class="{ copied }"
        :aria-label="copied ? 'Copied code' : 'Copy code'"
        @click="copyCode"
      >
        <svg
          v-if="!copied"
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
        <svg
          v-else
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
        {{ copied ? 'Copied' : 'Copy' }}
      </button>
    </div>
    <pre class="code-pre"><code v-html="highlighted" /></pre>
  </div>
</template>
