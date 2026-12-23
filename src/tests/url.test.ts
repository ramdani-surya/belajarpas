import { describe, expect, it } from 'vitest'
import { buildQuizUrl } from '../utils/url'

describe('buildQuizUrl', () => {
  it('returns root path for empty, whitespace-only, or bare question mark input', () => {
    expect(buildQuizUrl('')).toBe('/')
    expect(buildQuizUrl('   ')).toBe('/')
    expect(buildQuizUrl('?')).toBe('/')
    expect(buildQuizUrl('?#section')).toBe('/')
  })

  it('forwards full UTM query parameters cleanly to relative root path', () => {
    const result = buildQuizUrl(
      '?utm_source=instagram&utm_medium=paid_social&utm_campaign=kuis_belajarpas',
    )
    expect(result).toBe(
      '/?utm_source=instagram&utm_medium=paid_social&utm_campaign=kuis_belajarpas',
    )
  })

  it('normalizes query strings missing a leading question mark', () => {
    expect(buildQuizUrl('utm_source=whatsapp')).toBe('/?utm_source=whatsapp')
  })

  it('strips hash fragments when forwarding query parameters', () => {
    expect(buildQuizUrl('?utm_source=tiktok&utm_content=video1#hero')).toBe(
      '/?utm_source=tiktok&utm_content=video1',
    )
  })

  it('keeps potentially dangerous inputs locked to relative root paths', () => {
    const doubleSlash = buildQuizUrl('//evil.com')
    expect(doubleSlash.startsWith('/')).toBe(true)
    expect(doubleSlash.startsWith('//')).toBe(false)
    expect(doubleSlash).toBe('/?%2F%2Fevil.com=')

    const jsScheme = buildQuizUrl('javascript:alert(1)')
    expect(jsScheme.startsWith('/')).toBe(true)
    expect(jsScheme.startsWith('javascript:')).toBe(false)
    expect(jsScheme).toBe('/?javascript%3Aalert%281%29=')
  })
})
