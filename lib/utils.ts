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

// https://stackoverflow.com/questions/3942878/how-to-decide-font-color-in-white-or-black-depending-on-background-color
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
  return r * 0.299 + g * 0.587 + b * 0.114 > 186 ? '#000' : '#fff'
}

export function stringAvatar(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const normalizedName = words.join(' ')
  const first = Array.from(words[0] ?? '')[0] ?? ''
  const last =
    words.length > 1 ? (Array.from(words[words.length - 1] ?? '')[0] ?? '') : ''
  const children = `${first}${last}`

  const bgColor = stringToColor(normalizedName)
  const textColor = pickTextColorBasedOnBgColorSimple(bgColor)

  return {
    bgColor,
    textColor,
    children,
  }
}
