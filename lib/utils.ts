// https://mui.com/material-ui/react-avatar/#letter-avatars
function stringToColor(string: string) {
  let hash = 0
  let i

  for (i = 0; i < string.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash)
  }

  let color = '#'

  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff
    color += `00${value.toString(16)}`.slice(-2)
  }

  return color
}

function toLinearChannel(channel: number) {
  const normalized = channel / 255
  return normalized <= 0.03928
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4
}

// https://www.w3.org/TR/WCAG21/#dfn-relative-luminance
export function pickTextColorBasedOnBgColorSimple(bgColor: string) {
  const hex = bgColor.trim().replace(/^#/, '')
  const color =
    hex.length === 3
      ? hex
          .split('')
          .map((character) => character.repeat(2))
          .join('')
      : hex

  if (!/^[\da-f]{6}$/i.test(color)) {
    return '#fff'
  }

  const r = parseInt(color.substring(0, 2), 16) // hexToR
  const g = parseInt(color.substring(2, 4), 16) // hexToG
  const b = parseInt(color.substring(4, 6), 16) // hexToB
  const luminance =
    0.2126 * toLinearChannel(r) +
    0.7152 * toLinearChannel(g) +
    0.0722 * toLinearChannel(b)
  return luminance > 0.179 ? '#000' : '#fff'
}

type GraphemeSegmenter = {
  segment(input: string): Iterable<{ segment: string }>
}

type IntlWithSegmenter = typeof Intl & {
  Segmenter?: new (
    locales?: string | string[],
    options?: { granularity: 'grapheme' },
  ) => GraphemeSegmenter
}

const SegmenterCtor =
  typeof Intl !== 'undefined'
    ? (Intl as IntlWithSegmenter).Segmenter
    : undefined

const graphemeSegmenter = SegmenterCtor
  ? new SegmenterCtor(undefined, { granularity: 'grapheme' })
  : undefined

function firstGrapheme(word: string) {
  if (!word) {
    return ''
  }

  if (graphemeSegmenter) {
    for (const { segment } of graphemeSegmenter.segment(word)) {
      return segment
    }
  }

  return Array.from(word)[0] ?? ''
}

export function stringAvatar(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const normalizedName = words.join(' ')
  const first = firstGrapheme(words[0] ?? '')
  const last =
    words.length > 1 ? firstGrapheme(words[words.length - 1] ?? '') : ''
  const children = `${first}${last}`

  const bgColor = stringToColor(normalizedName)
  const textColor = pickTextColorBasedOnBgColorSimple(bgColor)

  return {
    bgColor,
    textColor,
    children,
  }
}
