<script setup lang="ts">
import { onMounted, ref } from 'vue'
import Avatar from 'vue-avatar-3'
import pkg from '../../package.json'
import DemoSection from './components/DemoSection.vue'
import Playground from './components/Playground.vue'

type PackageManager = 'pnpm' | 'npm' | 'yarn'

const packageManagers: PackageManager[] = ['pnpm', 'npm', 'yarn']
const theme = ref<'light' | 'dark'>('light')
const pm = ref<PackageManager>('pnpm')
const pmTabRefs = ref<HTMLButtonElement[]>([])
const installCopied = ref(false)
let installTimer: ReturnType<typeof setTimeout> | undefined

const installCommands: Record<PackageManager, string> = {
  pnpm: 'pnpm add vue-avatar-3',
  npm: 'npm install vue-avatar-3',
  yarn: 'yarn add vue-avatar-3',
}

function handlePmKeydown(event: KeyboardEvent, index: number) {
  let nextIndex: number | undefined

  if (event.key === 'ArrowRight') {
    nextIndex = (index + 1) % packageManagers.length
  } else if (event.key === 'ArrowLeft') {
    nextIndex = (index - 1 + packageManagers.length) % packageManagers.length
  } else if (event.key === 'Home') {
    nextIndex = 0
  } else if (event.key === 'End') {
    nextIndex = packageManagers.length - 1
  }

  if (nextIndex === undefined) {
    return
  }

  event.preventDefault()
  pm.value = packageManagers[nextIndex]
  pmTabRefs.value[nextIndex]?.focus()
}

onMounted(() => {
  const current = document.documentElement.dataset.theme
  theme.value = current === 'dark' ? 'dark' : 'light'
})

function toggleTheme() {
  const next = theme.value === 'dark' ? 'light' : 'dark'
  theme.value = next
  document.documentElement.dataset.theme = next
  try {
    localStorage.setItem('vue-avatar-3-theme', next)
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

async function copyInstall() {
  try {
    await navigator.clipboard.writeText(installCommands[pm.value])
    installCopied.value = true
    clearTimeout(installTimer)
    installTimer = setTimeout(() => {
      installCopied.value = false
    }, 1800)
  } catch {
    // Ignore clipboard errors
  }
}

// Interactive fallback state demo
type FallbackMode = 'loaded' | 'loading' | 'broken'
const fallbackMode = ref<FallbackMode>('loaded')
let loadSimTimer: ReturnType<typeof setTimeout> | undefined

const simulatedSrc = ref<string | undefined>('/avatars/kenji.svg')

function setFallbackMode(mode: FallbackMode) {
  clearTimeout(loadSimTimer)
  fallbackMode.value = mode
  if (mode === 'loaded') {
    simulatedSrc.value = '/avatars/kenji.svg'
  } else if (mode === 'broken') {
    simulatedSrc.value = '/avatars/does-not-exist.png'
  } else {
    // Show letter fallback first, then resolve to the image after a brief delay
    simulatedSrc.value = undefined
    loadSimTimer = setTimeout(() => {
      simulatedSrc.value = '/avatars/kenji.svg'
      fallbackMode.value = 'loaded'
    }, 1100)
  }
}

const letterNames = [
  'Ada Lovelace',
  'Alan Turing',
  'Grace Hopper',
  'Vue',
  '林徽因',
  'Yue Yang',
]

const contrastSwatches = [
  { name: 'Light Tint', bgColor: '#fef08a' },
  { name: 'Mint', bgColor: '#a7f3d0' },
  { name: 'Slate', bgColor: '#e2e8f0' },
  { name: 'Emerald', bgColor: '#059669' },
  { name: 'Ocean', bgColor: '#0369a1' },
  { name: 'Charcoal', bgColor: '#18181b' },
]

const fallbackCode = `<!-- 1. Loaded image takes priority -->
<Avatar src="/avatars/alex.svg" name="Alex Rivera" :size="52" />

<!-- 2. No src: renders letter avatar -->
<Avatar name="Maya Lin" :size="52" />

<!-- 3. Broken src: gracefully falls back to letter avatar -->
<Avatar src="/broken.png" name="Kenji Sato" :size="52" />

<!-- 4. Disable letter fallback -->
<Avatar src="/broken.png" name="Kenji Sato" :size="52" :fallback="false" />`

const letterCode = `<!-- Automatic initials & deterministic background color -->
<Avatar name="Ada Lovelace" />
<Avatar name="Alan Turing" />
<Avatar name="Vue" />
<Avatar name="林徽因" />

<!-- Custom hex bgColor with automatic light/dark text contrast -->
<Avatar name="Light Tint" bg-color="#fef08a" />
<Avatar name="Emerald" bg-color="#059669" />
<Avatar name="Charcoal" bg-color="#18181b" />`

const variantsCode = `<Avatar name="Alex Rivera" src="/avatars/alex.svg" :size="56" variant="circular" />
<Avatar name="Maya Lin" src="/avatars/maya.svg" :size="56" variant="rounded" />
<Avatar name="Kenji Sato" src="/avatars/kenji.svg" :size="56" variant="rounded" :round="16" />
<Avatar name="Grace Hopper" :size="56" variant="rounded" round="1.25rem" />
<Avatar name="Alan Turing" :size="56" variant="square" />`

const sizesCode = `<Avatar name="Vue Avatar" :size="24" />
<Avatar name="Vue Avatar" :size="32" />
<Avatar name="Vue Avatar" :size="40" />
<Avatar name="Vue Avatar" :size="56" />
<Avatar name="Vue Avatar" :size="72" />
<Avatar name="Vue Avatar" size="3rem" />
<Avatar name="Vue Avatar" size="4.5rem" />`

const imgPropsCode = `<!-- Responsive image with width descriptors (srcSet + sizes) -->
<Avatar
  src="/avatars/alex.svg"
  src-set="/avatars/alex.svg 400w, /avatars/kenji.svg 800w"
  sizes="(min-width: 768px) 800px, 400px"
  alt="Responsive avatar"
  :size="56"
/>

<!-- Pass native <img> attributes via imgProps (overrides top-level image props) -->
<Avatar
  name="Maya Lin"
  :size="56"
  :img-props="{
    src: '/avatars/maya.svg',
    loading: 'lazy',
    decoding: 'async',
    referrerpolicy: 'no-referrer',
  }"
/>`

const apiProps = [
  {
    name: 'src',
    type: 'string',
    default: '—',
    description: 'The image source URL.',
  },
  {
    name: 'alt',
    type: 'string',
    default: 'name ?? ""',
    description:
      'Accessible alt text for the image (and aria-label on fallback).',
  },
  {
    name: 'srcSet',
    type: 'string',
    default: '—',
    description: 'The responsive image srcset attribute.',
  },
  {
    name: 'sizes',
    type: 'string',
    default: '—',
    description: 'The responsive image sizes attribute.',
  },
  {
    name: 'imgProps',
    type: 'ImgHTMLAttributes',
    default: '—',
    description:
      'Attributes applied directly to the inner <img> element. Overrides top-level image props.',
  },
  {
    name: 'name',
    type: 'string',
    default: '—',
    description:
      'Name used to generate a letter avatar while loading, when no image is provided, or on load error.',
  },
  {
    name: 'bgColor',
    type: 'string',
    default: 'auto',
    description:
      'Custom background color for the letter avatar. Use a 3- or 6-digit hex color for automatic text contrast.',
  },
  {
    name: 'size',
    type: 'string | number',
    default: "'40px'",
    description:
      'Width and height of the avatar. Accepts a number (px) or any valid CSS length.',
  },
  {
    name: 'variant',
    type: "'circular' | 'rounded' | 'square'",
    default: "'circular'",
    description: 'Shape of the avatar container.',
  },
  {
    name: 'round',
    type: 'string | number',
    default: "'8px'",
    description:
      'Border radius when variant is set to "rounded". Accepts a number (px) or CSS length.',
  },
  {
    name: 'fallback',
    type: 'boolean',
    default: 'true',
    description:
      'Whether to display the letter avatar while loading, when src is omitted, or when the image fails to load.',
  },
]
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <a href="#" class="brand">
        <Avatar name="Vue Avatar" :size="26" bg-color="#059669" />
        <span>vue-avatar-3</span>
        <span class="brand-version">v{{ pkg.version }}</span>
      </a>

      <nav class="header-nav" aria-label="Primary navigation">
        <a href="#playground" class="nav-link">Playground</a>
        <a href="#fallback" class="nav-link">Examples</a>
        <a href="#api" class="nav-link">API</a>
      </nav>

      <div class="header-actions">
        <a
          class="icon-btn"
          href="https://github.com/g1eny0ung/vue-avatar-3"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub repository"
          title="GitHub"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
            />
          </svg>
        </a>

        <a
          class="icon-btn"
          href="https://www.npmjs.com/package/vue-avatar-3"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="npm package"
          title="npm"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 2500 2500"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M0 0h2500v2500H0zM1241.5 268.5h-973v1962.9h972.9V763.5h495v1467.9h495V268.5z"
            />
          </svg>
        </a>

        <button
          type="button"
          class="icon-btn"
          :aria-label="
            theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
          "
          :title="theme === 'dark' ? 'Light mode' : 'Dark mode'"
          @click="toggleTheme"
        >
          <svg
            v-if="theme === 'dark'"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
          <svg
            v-else
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        </button>
      </div>
    </div>
  </header>

  <main class="container">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-layout">
        <div>
          <h1 class="hero-title">vue-avatar-3</h1>
          <p class="hero-desc">
            A lightweight, zero-dependency avatar component for Vue 3 with
            automatic letter avatars, contrast-aware colors, and graceful image
            fallbacks.
          </p>

          <div class="install-bar">
            <div class="pm-tabs" role="tablist" aria-label="Package manager">
              <button
                v-for="(item, index) in packageManagers"
                :id="`pm-tab-${item}`"
                :key="item"
                ref="pmTabRefs"
                type="button"
                role="tab"
                class="pm-tab"
                :class="{ active: pm === item }"
                :aria-selected="pm === item"
                :aria-controls="`pm-panel-${item}`"
                :tabindex="pm === item ? 0 : -1"
                @click="pm = item"
                @keydown="handlePmKeydown($event, index)"
              >
                {{ item }}
              </button>
            </div>
            <div
              :id="`pm-panel-${pm}`"
              class="install-cmd"
              role="tabpanel"
              :aria-labelledby="`pm-tab-${pm}`"
            >
              <code>
                <span class="prompt">$</span>{{ installCommands[pm] }}
              </code>
              <button
                type="button"
                class="copy-btn"
                :class="{ copied: installCopied }"
                @click="copyInstall"
              >
                {{ installCopied ? 'Copied' : 'Copy' }}
              </button>
            </div>
          </div>
        </div>

        <div class="hero-Showcase" aria-label="Avatar showcase">
          <div class="hero-avatar-row">
            <div class="hero-avatar-item">
              <Avatar src="/avatars/alex.svg" name="Alex Rivera" :size="48" />
            </div>
            <div class="hero-avatar-item">
              <Avatar src="/avatars/maya.svg" name="Maya Lin" :size="48" />
            </div>
            <div class="hero-avatar-item">
              <Avatar src="/avatars/kenji.svg" name="Kenji Sato" :size="48" />
            </div>
            <div class="hero-avatar-item">
              <Avatar name="Grace Hopper" :size="48" />
            </div>
            <div class="hero-avatar-item">
              <Avatar name="Yue Yang" :size="48" bg-color="#059669" />
            </div>
          </div>
          <span class="hero-showcase-caption">
            images · initials · auto contrast
          </span>
        </div>
      </div>
    </section>

    <!-- Interactive Playground -->
    <Playground />

    <!-- Demo 1: Image & Fallback Priority -->
    <DemoSection
      id="fallback"
      title="Image & Fallback Priority"
      description="Images take priority once loaded. While loading, when src is omitted, or when loading fails, the component falls back to a letter avatar derived from name."
      :code="fallbackCode"
    >
      <div class="demo-grid">
        <div class="demo-tile">
          <Avatar src="/avatars/alex.svg" name="Alex Rivera" :size="52" />
          <div class="demo-tile-label">Loaded image</div>
          <div class="demo-tile-meta">src + name</div>
        </div>

        <div class="demo-tile">
          <Avatar name="Maya Lin" :size="52" />
          <div class="demo-tile-label">Letter avatar</div>
          <div class="demo-tile-meta">name only</div>
        </div>

        <div class="demo-tile">
          <Avatar src="/avatars/broken-link.png" name="Kenji Sato" :size="52" />
          <div class="demo-tile-label">Error fallback</div>
          <div class="demo-tile-meta">broken src</div>
        </div>

        <div class="demo-tile">
          <Avatar
            src="/avatars/broken-link.png"
            name="Kenji Sato"
            :size="52"
            :fallback="false"
            style="border: 1px dashed var(--border-strong)"
          />
          <div class="demo-tile-label">Fallback disabled</div>
          <div class="demo-tile-meta">:fallback="false"</div>
        </div>
      </div>

      <div
        style="
          margin-top: 20px;
          padding-top: 18px;
          border-top: 1px solid var(--border);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
        "
      >
        <div style="display: flex; align-items: center; gap: 14px">
          <Avatar :src="simulatedSrc" name="Kenji Sato" :size="48" />
          <div>
            <div class="demo-tile-label">Interactive state check</div>
            <div class="demo-tile-meta">
              {{
                fallbackMode === 'loading'
                  ? 'Showing letter fallback while image loads...'
                  : fallbackMode === 'broken'
                    ? 'Image failed → showing letter fallback'
                    : 'Image loaded'
              }}
            </div>
          </div>
        </div>

        <div class="segmented" role="group" aria-label="Simulate image state">
          <button
            type="button"
            class="segmented-btn"
            :class="{ active: fallbackMode === 'loaded' }"
            @click="setFallbackMode('loaded')"
          >
            Loaded
          </button>
          <button
            type="button"
            class="segmented-btn"
            :class="{ active: fallbackMode === 'loading' }"
            @click="setFallbackMode('loading')"
          >
            Simulate Load
          </button>
          <button
            type="button"
            class="segmented-btn"
            :class="{ active: fallbackMode === 'broken' }"
            @click="setFallbackMode('broken')"
          >
            Broken URL
          </button>
        </div>
      </div>
    </DemoSection>

    <!-- Demo 2: Letter Avatars & Auto Contrast -->
    <DemoSection
      id="letters"
      title="Letter Avatars & Auto Contrast"
      description="Each name deterministically hashes to a background color and automatically selects black or white text for legibility. Custom 3- or 6-digit hex bgColor values also pick contrasting text automatically."
      :code="letterCode"
    >
      <div class="demo-row" style="margin-bottom: 22px">
        <div v-for="person in letterNames" :key="person" class="demo-item">
          <Avatar :name="person" :size="48" />
          <span class="demo-caption">{{ person }}</span>
        </div>
      </div>

      <div
        class="demo-row"
        style="padding-top: 18px; border-top: 1px solid var(--border)"
      >
        <div
          v-for="swatch in contrastSwatches"
          :key="swatch.bgColor"
          class="demo-item"
        >
          <Avatar :name="swatch.name" :bg-color="swatch.bgColor" :size="48" />
          <span class="demo-caption">{{ swatch.bgColor }}</span>
        </div>
      </div>
    </DemoSection>

    <!-- Demo 3: Variants & Border Radius -->
    <DemoSection
      id="variants"
      title="Variants & Border Radius"
      description="Switch between circular, rounded, and square containers. When using rounded, customize the corner radius with the round prop."
      :code="variantsCode"
    >
      <div class="demo-row">
        <div class="demo-item">
          <Avatar
            src="/avatars/alex.svg"
            name="Alex Rivera"
            :size="56"
            variant="circular"
          />
          <span class="demo-caption">circular</span>
        </div>
        <div class="demo-item">
          <Avatar
            src="/avatars/maya.svg"
            name="Maya Lin"
            :size="56"
            variant="rounded"
          />
          <span class="demo-caption">rounded (8px)</span>
        </div>
        <div class="demo-item">
          <Avatar
            src="/avatars/kenji.svg"
            name="Kenji Sato"
            :size="56"
            variant="rounded"
            :round="16"
          />
          <span class="demo-caption">round="16"</span>
        </div>
        <div class="demo-item">
          <Avatar
            name="Grace Hopper"
            :size="56"
            variant="rounded"
            round="1.25rem"
          />
          <span class="demo-caption">round="1.25rem"</span>
        </div>
        <div class="demo-item">
          <Avatar name="Alan Turing" :size="56" variant="square" />
          <span class="demo-caption">square</span>
        </div>
      </div>
    </DemoSection>

    <!-- Demo 4: Sizes -->
    <DemoSection
      id="sizes"
      title="Sizes"
      description="Accepts numeric pixel values or any CSS unit string. Letter avatar font size scales proportionally at 40% of the container size."
      :code="sizesCode"
    >
      <div class="demo-row" style="align-items: flex-end">
        <div
          v-for="item in [
            { value: 24, label: '24' },
            { value: 32, label: '32' },
            { value: 40, label: '40 (default)' },
            { value: 56, label: '56' },
            { value: 72, label: '72' },
            { value: '3rem', label: '3rem' },
            { value: '4.5rem', label: '4.5rem' },
          ]"
          :key="item.label"
          class="demo-item"
        >
          <Avatar name="Vue Avatar" :size="item.value" bg-color="#059669" />
          <span class="demo-caption">{{ item.label }}</span>
        </div>
      </div>
    </DemoSection>

    <!-- Demo 5: Advanced Image Attributes -->
    <DemoSection
      id="img-props"
      title="Responsive & Native Image Props"
      description="Forward srcSet, sizes, or any native HTML <img> attribute via imgProps. Attributes in imgProps take precedence over top-level image props."
      :code="imgPropsCode"
    >
      <div class="demo-row">
        <div class="demo-item">
          <Avatar
            src="/avatars/alex.svg"
            src-set="/avatars/alex.svg 400w, /avatars/kenji.svg 800w"
            sizes="(min-width: 768px) 800px, 400px"
            alt="Responsive avatar"
            :size="56"
          />
          <span class="demo-caption">srcSet (400w / 800w) + sizes</span>
        </div>

        <div class="demo-item">
          <Avatar
            name="Maya Lin"
            :size="56"
            :img-props="{
              src: '/avatars/maya.svg',
              loading: 'lazy',
              decoding: 'async',
              referrerpolicy: 'no-referrer',
            }"
          />
          <span class="demo-caption">imgProps override</span>
        </div>
      </div>
    </DemoSection>

    <!-- API Reference -->
    <section id="api" class="section">
      <div class="section-header">
        <h2 class="section-title">Props API</h2>
        <p class="section-desc">
          Complete reference for all props supported by
          <code>&lt;Avatar /&gt;</code>.
        </p>
      </div>

      <div class="card">
        <div class="table-wrap">
          <table class="api-table">
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="prop in apiProps" :key="prop.name">
                <td class="prop-name">
                  <code>{{ prop.name }}</code>
                </td>
                <td>
                  <code>{{ prop.type }}</code>
                </td>
                <td>
                  <code>{{ prop.default }}</code>
                </td>
                <td>{{ prop.description }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <span>MIT License · Built for Vue 3</span>
      <div class="footer-links">
        <a
          href="https://github.com/g1eny0ung/vue-avatar-3"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          href="https://www.npmjs.com/package/vue-avatar-3"
          target="_blank"
          rel="noopener noreferrer"
        >
          NPM
        </a>
      </div>
    </div>
  </footer>
</template>
