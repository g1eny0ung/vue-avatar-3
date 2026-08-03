import { describe, expect, it } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'

import Avatar from './Avatar.vue'

describe('Avatar SSR', () => {
  it('renders an image without browser globals', async () => {
    const app = createSSRApp(Avatar, {
      src: 'https://example.com/avatar.png',
      name: 'John Doe',
    })

    const html = await renderToString(app)

    expect(html).toContain('<img')
    expect(html).toContain('src="https://example.com/avatar.png"')
    expect(html).toContain('alt="John Doe"')
  })
})
