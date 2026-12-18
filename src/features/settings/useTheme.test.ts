import { expect, test } from 'vitest'
import { parseTheme } from './useTheme'

test('parseTheme: nieznana albo pusta wartość oznacza auto', () => {
  expect(parseTheme('light')).toBe('light')
  expect(parseTheme('dark')).toBe('dark')
  expect(parseTheme(null)).toBe('auto')
  expect(parseTheme('auto')).toBe('auto')
  expect(parseTheme('sepia')).toBe('auto')
})
