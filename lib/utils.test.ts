import { describe, it, expect } from 'vitest'
import { pickTextColorBasedOnBgColorSimple, stringAvatar } from './utils'

describe('utils', () => {
  it('stringAvatar', () => {
    expect(stringAvatar('John Doe').children).toBe('JD')
    expect(stringAvatar('Foo').children).toBe('F')
    expect(stringAvatar('  John   Fitzgerald   Doe  ').children).toBe('JD')
    expect(stringAvatar('😀 Person').children).toBe('😀P')
    expect(stringAvatar('   ').children).toBe('')
  })

  it('preserves combining diacritics and compound emojis in initials', () => {
    expect(stringAvatar('e\u0301clair A\u0301lvaro').children).toBe(
      'e\u0301A\u0301',
    )
    expect(stringAvatar('👩🏽‍💻 Rivera').children).toBe('👩🏽‍💻R')
    expect(stringAvatar('🇺🇸 Alice').children).toBe('🇺🇸A')
  })

  it('chooses readable text for short, long, and light gray hex colors', () => {
    expect(pickTextColorBasedOnBgColorSimple('#fff')).toBe('#000')
    expect(pickTextColorBasedOnBgColorSimple('#000000')).toBe('#fff')
    expect(pickTextColorBasedOnBgColorSimple('#bababa')).toBe('#000')
    expect(pickTextColorBasedOnBgColorSimple('#999999')).toBe('#000')
    expect(pickTextColorBasedOnBgColorSimple('#0369a1')).toBe('#fff')
  })
})
