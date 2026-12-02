<script setup lang="ts">
import CodeBlock from './CodeBlock.vue'

defineProps<{
  id: string
  title: string
  description: string
  code: string
  codeLabel?: string
}>()
</script>

<template>
  <section :id="id" class="section">
    <div class="section-header">
      <h2 class="section-title">{{ title }}</h2>
      <p class="section-desc">
        <slot name="description">{{ description }}</slot>
      </p>
    </div>

    <div class="card">
      <div class="demo-stage">
        <slot />
      </div>
      <CodeBlock :code="code" :label="codeLabel" />
    </div>
  </section>
</template>
