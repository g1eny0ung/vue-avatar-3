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

  it('chooses readable text for short and long hex colors', () => {
    expect(pickTextColorBasedOnBgColorSimple('#fff')).toBe('#000')
    expect(pickTextColorBasedOnBgColorSimple('#000000')).toBe('#fff')
  })
})
