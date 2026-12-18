import { describe, expect, it } from 'vitest'
import { safeRedirect } from './safeRedirect'

describe('safeRedirect', () => {
  it.each(['/\\example.org', '/\t/example.org', '/\n/example.org', '/\r/example.org'])(
    'odrzuca niejednoznaczny adres %j',
    (path) => expect(safeRedirect(path)).toBe('/app'),
  )

  it('przepuszcza ścieżki wewnętrzne razem z parametrami i hashem', () => {
    expect(safeRedirect('/app/practice')).toBe('/app/practice')
    expect(safeRedirect('/app/practice?ref=abc#krok')).toBe('/app/practice?ref=abc#krok')
  })

  it('odrzuca adresy prowadzące poza aplikację', () => {
    expect(safeRedirect('//evil.com')).toBe('/app')
    expect(safeRedirect('///evil.com')).toBe('/app')
    expect(safeRedirect('https://evil.com')).toBe('/app')
    expect(safeRedirect('http://evil.com')).toBe('/app')
    expect(safeRedirect('javascript:alert(1)')).toBe('/app')
  })

  it('odrzuca wszystko, co nie jest ścieżką', () => {
    expect(safeRedirect(undefined)).toBe('/app')
    expect(safeRedirect(null)).toBe('/app')
    expect(safeRedirect('')).toBe('/app')
    expect(safeRedirect('app/practice')).toBe('/app')
    expect(safeRedirect(42)).toBe('/app')
    expect(safeRedirect({ from: '/app' })).toBe('/app')
  })
})
