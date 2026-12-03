import '@testing-library/jest-dom/vitest'
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, waitFor } from '@testing-library/vue'

import Avatar from './Avatar.vue'

describe('Avatar', () => {
  it('renders the image and reveals it after it loads', async () => {
    const { getByRole } = render(Avatar, {
      props: {
        src: 'https://example.com/avatar.png',
        alt: 'John Doe',
      },
    })
    const image = getByRole('img', { name: 'John Doe' })

    expect(image).toHaveAttribute('src', 'https://example.com/avatar.png')
    expect(image).toHaveStyle({ objectFit: 'cover', opacity: '0' })

    await fireEvent.load(image)

    expect(image).toHaveStyle({ opacity: '1' })
  })

  it('renders a letter avatar after the image fails', async () => {
    const { getByRole, getByText } = render(Avatar, {
      props: {
        src: 'https://example.com/missing.png',
        name: 'John Doe',
      },
    })

    await fireEvent.error(getByRole('img', { name: 'John Doe' }))

    const avatar = getByRole('img', { name: 'John Doe' })
    expect(avatar.tagName).toBe('DIV')
    expect(avatar).toHaveStyle('color: #fff')
    expect(getByText('JD')).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders an accessible letter avatar when only a name is provided', () => {
    const { getByRole, getByText } = render(Avatar, {
      props: { name: 'John Doe' },
    })

    expect(getByText('JD')).toHaveAttribute('aria-hidden', 'true')
    expect(getByRole('img', { name: 'John Doe' })).toBeInTheDocument()
  })

  it('supports shorthand hex background colors', () => {
    const { container } = render(Avatar, {
      props: {
        name: 'John Doe',
        bgColor: '#fff',
      },
    })

    expect(container.firstElementChild).toHaveStyle({
      backgroundColor: '#fff',
      color: '#000',
    })
  })

  it('lets imgProps override the dedicated image props', () => {
    const { getByRole } = render(Avatar, {
      props: {
        src: 'https://example.com/direct.png',
        srcSet: 'direct-2x.png 2x',
        sizes: '50vw',
        alt: 'Direct source',
        imgProps: {
          src: 'https://example.com/override.png',
          srcset: 'override-2x.png 2x',
          sizes: '100vw',
          alt: 'Override source',
        },
      },
    })
    const image = getByRole('img', { name: 'Override source' })

    expect(image).toHaveAttribute('src', 'https://example.com/override.png')
    expect(image).toHaveAttribute('srcset', 'override-2x.png 2x')
    expect(image).toHaveAttribute('sizes', '100vw')
  })

  it('resets the loaded state when the source changes', async () => {
    const { getByRole, rerender } = render(Avatar, {
      props: {
        src: 'https://example.com/first.png',
        alt: 'Avatar',
      },
    })
    const firstImage = getByRole('img', { name: 'Avatar' })

    await fireEvent.load(firstImage)
    expect(firstImage).toHaveStyle({ opacity: '1' })

    await rerender({
      src: 'https://example.com/second.png',
      alt: 'Avatar',
    })

    expect(getByRole('img', { name: 'Avatar' })).toHaveStyle({ opacity: '0' })
  })

  it('shows the fallback when a previously loaded source is cleared', async () => {
    const { getByRole, getByText, rerender } = render(Avatar, {
      props: {
        src: 'https://example.com/avatar.png',
        name: 'John Doe',
      },
    })

    await fireEvent.load(getByRole('img', { name: 'John Doe' }))
    await rerender({ src: undefined, name: 'John Doe' })

    expect(getByText('JD')).toBeInTheDocument()
    expect(getByRole('img', { name: 'John Doe' }).tagName).toBe('DIV')
  })

  it('preserves user image event handlers', async () => {
    const onLoad = vi.fn()
    const { getByRole } = render(Avatar, {
      props: {
        src: 'https://example.com/avatar.png',
        alt: 'Avatar',
        imgProps: { onLoad },
      },
    })
    const image = getByRole('img', { name: 'Avatar' })

    await fireEvent.load(image)

    expect(onLoad).toHaveBeenCalledOnce()
    expect(image).toHaveStyle({ opacity: '1' })
  })

  it('accepts zero as an explicit size and rounded radius', () => {
    const { container } = render(Avatar, {
      props: {
        name: 'John Doe',
        size: 0,
        variant: 'rounded',
        round: 0,
      },
    })

    expect(container.firstElementChild).toHaveStyle({
      width: '0px',
      height: '0px',
      borderRadius: '0px',
    })
  })

  it('renders the square variant without a border radius', () => {
    const { container } = render(Avatar, {
      props: {
        name: 'John Doe',
        variant: 'square',
      },
    })

    expect(container.firstElementChild).not.toHaveStyle('border-radius: 8px')
  })

  it('does not render a letter avatar when fallback is disabled', async () => {
    const { getByRole, queryByText } = render(Avatar, {
      props: {
        src: 'https://example.com/missing.png',
        name: 'John Doe',
        fallback: false,
      },
    })

    await fireEvent.error(getByRole('img', { name: 'John Doe' }))

    expect(queryByText('JD')).not.toBeInTheDocument()
  })

  it('reveals an already-cached image on mount', async () => {
    const completeSpy = vi
      .spyOn(HTMLImageElement.prototype, 'complete', 'get')
      .mockReturnValue(true)
    const naturalWidthSpy = vi
      .spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get')
      .mockReturnValue(120)

    try {
      const { getByRole } = render(Avatar, {
        props: {
          src: 'https://example.com/cached.png',
          alt: 'Cached Avatar',
        },
      })

      await waitFor(() => {
        expect(getByRole('img', { name: 'Cached Avatar' })).toHaveStyle({
          opacity: '1',
        })
      })
    } finally {
      completeSpy.mockRestore()
      naturalWidthSpy.mockRestore()
    }
  })

  it('falls back to a letter avatar if the image already failed before mount', async () => {
    const completeSpy = vi
      .spyOn(HTMLImageElement.prototype, 'complete', 'get')
      .mockReturnValue(true)
    const naturalWidthSpy = vi
      .spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get')
      .mockReturnValue(0)

    try {
      const { findByText, getByRole } = render(Avatar, {
        props: {
          src: 'https://example.com/broken.png',
          name: 'John Doe',
        },
      })

      expect(await findByText('JD')).toBeInTheDocument()
      expect(getByRole('img', { name: 'John Doe' }).tagName).toBe('DIV')
    } finally {
      completeSpy.mockRestore()
      naturalWidthSpy.mockRestore()
    }
  })

  it('shows the letter avatar while loading and clears it and bgColor after load', async () => {
    const { container, getByRole, queryByText } = render(Avatar, {
      props: {
        src: 'https://example.com/avatar.png',
        name: 'John Doe',
        bgColor: '#fff',
      },
    })

    expect(queryByText('JD')).toHaveAttribute('aria-hidden', 'true')
    expect(container.firstElementChild).toHaveStyle({
      backgroundColor: '#fff',
    })

    await fireEvent.load(getByRole('img', { name: 'John Doe' }))

    expect(queryByText('JD')).not.toBeInTheDocument()
    expect(container.firstElementChild).not.toHaveStyle({
      backgroundColor: '#fff',
    })
  })

  it('scales fontSize with size on the initials element without setting fontSize on the container', () => {
    const { container, getByText } = render(Avatar, {
      props: {
        name: 'John Doe',
        size: 80,
      },
    })
    const root = container.firstElementChild as HTMLElement

    expect(root).toHaveStyle({
      width: '80px',
      height: '80px',
    })
    expect(root.style.fontSize).toBe('')
    expect(root.style.lineHeight).toBe('')
    expect(getByText('JD')).toHaveStyle({
      fontSize: 'calc(80px * 0.4)',
      lineHeight: '1',
    })
  })

  it('preserves em-based container size and border radius without container fontSize interference', () => {
    const { container, getByText } = render(Avatar, {
      props: {
        name: 'John Doe',
        size: '4em',
        variant: 'rounded',
        round: '1em',
      },
    })
    const root = container.firstElementChild as HTMLElement

    expect(root.style.width).toBe('4em')
    expect(root.style.height).toBe('4em')
    expect(root.style.borderRadius).toBe('1em')
    expect(root).toHaveStyle({
      width: '64px',
      height: '64px',
    })
    expect(root.style.fontSize).toBe('')
    expect(root.style.lineHeight).toBe('')
    const initials = getByText('JD')
    expect(initials.style.fontSize).toBe('calc(4em * 0.4)')
    expect(initials.style.lineHeight).toBe('1')
  })

  it('ignores whitespace-only image sources', () => {
    const { container, getByText } = render(Avatar, {
      props: {
        src: '   ',
        name: 'John Doe',
      },
    })

    expect(container.querySelector('img')).not.toBeInTheDocument()
    expect(getByText('JD')).toBeInTheDocument()
  })

  it('respects an explicitly empty alt for decorative letter avatars', () => {
    const { container, getByText } = render(Avatar, {
      props: {
        name: 'John Doe',
        alt: '',
      },
    })

    expect(getByText('JD')).toHaveAttribute('aria-hidden', 'true')
    expect(container.firstElementChild).not.toHaveAttribute('role')
    expect(container.firstElementChild).not.toHaveAttribute('aria-label')
  })

  it('ignores a late error from a previous image after a newer image has loaded', async () => {
    const { getByRole, queryByText, rerender } = render(Avatar, {
      props: {
        src: 'https://example.com/first.png',
        name: 'John Doe',
      },
    })
    const firstImage = getByRole('img', { name: 'John Doe' })

    await rerender({
      src: 'https://example.com/second.png',
      name: 'John Doe',
    })
    const secondImage = getByRole('img', { name: 'John Doe' })
    await fireEvent.load(secondImage)

    await fireEvent.error(firstImage)

    expect(secondImage).toHaveStyle({ opacity: '1' })
    expect(queryByText('JD')).not.toBeInTheDocument()
  })

  it('ignores a late load from a previous image while the newer image is still loading', async () => {
    const { getByRole, getByText, rerender } = render(Avatar, {
      props: {
        src: 'https://example.com/first.png',
        name: 'John Doe',
      },
    })
    const firstImage = getByRole('img', { name: 'John Doe' })

    await rerender({
      src: 'https://example.com/second.png',
      name: 'John Doe',
    })
    const secondImage = getByRole('img', { name: 'John Doe' })

    await fireEvent.load(firstImage)

    expect(secondImage).toHaveStyle({ opacity: '0' })
    expect(getByText('JD')).toBeInTheDocument()
  })

  it('recovers when a responsive image loads after an earlier candidate fails', async () => {
    const { container, getByRole, getByText, queryByText } = render(Avatar, {
      props: {
        srcSet:
          'https://example.com/small-broken.png 400w, https://example.com/large.png 1200w',
        sizes: '100vw',
        name: 'John Doe',
      },
    })
    const image = container.querySelector('img') as HTMLImageElement

    await fireEvent.error(image)

    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('aria-hidden', 'true')
    expect(image).toHaveStyle({ opacity: '0', pointerEvents: 'none' })
    expect(getByText('JD')).toBeInTheDocument()
    expect(getByRole('img', { name: 'John Doe' }).tagName).toBe('DIV')

    await fireEvent.load(image)

    expect(image).not.toHaveAttribute('aria-hidden')
    expect(image).toHaveStyle({ opacity: '1' })
    expect(queryByText('JD')).not.toBeInTheDocument()
    expect(getByRole('img', { name: 'John Doe' })).toBe(image)
  })

  it('preserves alt text as accessible fallback when src fails without name', async () => {
    const { getByRole } = render(Avatar, {
      props: {
        src: 'https://example.com/missing.png',
        alt: 'Ada Lovelace',
      },
    })

    await fireEvent.error(getByRole('img', { name: 'Ada Lovelace' }))

    const fallback = getByRole('img', { name: 'Ada Lovelace' })
    expect(fallback.tagName).toBe('DIV')
  })

  it('preserves custom imgProps aria-label and aria-hidden on fallback after error', async () => {
    const { getByRole, rerender, container } = render(Avatar, {
      props: {
        src: 'https://example.com/missing.png',
        name: 'Ada Lovelace',
        imgProps: {
          'aria-label': 'Team Lead',
        },
      },
    })

    await fireEvent.error(getByRole('img', { name: 'Team Lead' }))
    expect(getByRole('img', { name: 'Team Lead' }).tagName).toBe('DIV')

    await rerender({
      src: 'https://example.com/missing-decorative.png',
      name: 'Ada Lovelace',
      imgProps: {
        'aria-hidden': true,
      },
    })

    const decorativeImg = container.querySelector('img') as HTMLImageElement
    await fireEvent.error(decorativeImg)

    expect(container.firstElementChild).not.toHaveAttribute('role')
    expect(container.firstElementChild).not.toHaveAttribute('aria-label')
  })

  it('preserves imgProps aria-labelledby consistently across loaded and error states', async () => {
    const labelEl = document.createElement('span')
    labelEl.id = 'avatar-author-label'
    labelEl.textContent = 'Author Ada Lovelace'
    document.body.appendChild(labelEl)

    try {
      const { getByRole, rerender } = render(Avatar, {
        props: {
          src: 'https://example.com/ada.png',
          name: 'Ada Lovelace',
          imgProps: {
            'aria-labelledby': 'avatar-author-label',
          },
        },
      })

      const loadedImg = getByRole('img', { name: 'Author Ada Lovelace' })
      await fireEvent.load(loadedImg)
      expect(getByRole('img', { name: 'Author Ada Lovelace' })).toBe(loadedImg)

      await rerender({
        src: 'https://example.com/missing-ada.png',
        name: 'Ada Lovelace',
        imgProps: {
          'aria-labelledby': 'avatar-author-label',
        },
      })

      await fireEvent.error(getByRole('img', { name: 'Author Ada Lovelace' }))
      const fallback = getByRole('img', { name: 'Author Ada Lovelace' })
      expect(fallback.tagName).toBe('DIV')
      expect(fallback).toHaveAttribute('aria-labelledby', 'avatar-author-label')
      expect(fallback).not.toHaveAttribute('aria-label')

      await rerender({
        src: 'https://example.com/missing-no-name.png',
        name: undefined,
        imgProps: {
          'aria-labelledby': 'avatar-author-label',
        },
      })

      await fireEvent.error(getByRole('img', { name: 'Author Ada Lovelace' }))
      const namelessFallback = getByRole('img', { name: 'Author Ada Lovelace' })
      expect(namelessFallback.tagName).toBe('DIV')
      expect(namelessFallback).toHaveAttribute(
        'aria-labelledby',
        'avatar-author-label',
      )
    } finally {
      labelEl.remove()
    }
  })
})
