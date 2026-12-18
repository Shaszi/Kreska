/// <reference types="node" />
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { BRUSH_SWATCHES } from '../features/canvas/hooks/useBrushSettings'
import { DARK_SHEET, LIGHT_SHEET, DEFAULT_INK, brushContrast, displayInk } from '../features/canvas/utils/themeColors'
import { blendHex, contrastRatio } from './contrast'

it('oblicza kontrast sRGB i uwzględnia przezroczystość', () => {
  expect(contrastRatio('#000000', '#ffffff')).toBe(21)
  expect(contrastRatio('#ffffff', '#ffffff')).toBe(1)
  expect(contrastRatio('#777777', '#ffffff')).toBeCloseTo(4.478, 3)
  expect(blendHex('#ffffff', '#000000', 0.5)).toBe('#808080')
})

const css = readFileSync('src/index.css', 'utf8')
const tokens = [...css.matchAll(/--([\w-]+):\s*light-dark\((#[\da-f]{6}),\s*(#[\da-f]{6})\)/gi)]
const surfaces = ['paper', 'paper-dim', 'surface', 'surface-dim', 'primary-soft', 'accent-soft']

for (const dark of [false, true]) {
  describe(dark ? 'Motyw ciemny' : 'Motyw jasny', () => {
    const palette = Object.fromEntries(tokens.map((match) => [match[1], match[dark ? 3 : 2]]))
    const sheet = dark ? DARK_SHEET : LIGHT_SHEET

    function check(fg: string, bg: string, min = 4.5) {
      const ratio = contrastRatio(palette['color-' + fg], palette['color-' + bg])
      expect.soft(ratio, fg + ' / ' + bg).toBeGreaterThanOrEqual(min)
    }

    it.each(surfaces)('tekst, obramowania i fokus na tle %s', (bg) => {
      for (const fg of ['ink', 'ink-soft', 'ink-faint', 'accent', 'accent-strong', 'pink', 'cyan', 'mint', 'lemon', 'orange']) {
        check(fg, bg)
      }
      check('line-strong', bg, 3)
    })

    it('tekst przycisków i komunikatów', () => {
      for (const action of ['primary', 'accent']) {
        check('on-' + action, action)
        check('on-' + action, action + '-strong')
      }
      for (const status of ['success', 'warn', 'danger']) {
        check(status, status + '-soft')
        check(status, 'surface')
      }
    })

    it('płótno, linia pomocnicza i punkt startowy', () => {
      expect(palette['sheet-background']).toBe(sheet.background)
      expect(palette['color-guide']).toBe(sheet.guide)
      expect(contrastRatio(displayInk(DEFAULT_INK, dark), sheet.background)).toBeGreaterThanOrEqual(7)
      const band = blendHex(sheet.guide, sheet.background, 0.4)
      expect(contrastRatio(blendHex(sheet.guide, band, 0.9), sheet.background)).toBeGreaterThanOrEqual(3)
      expect(contrastRatio(sheet.start, sheet.background)).toBeGreaterThanOrEqual(3)
    })

    it.each(BRUSH_SWATCHES)('pędzel $name przy pełnym i minimalnym kryciu', ({ color }) => {
      expect(brushContrast(color, 1, dark)).toBeGreaterThanOrEqual(3)
      expect(brushContrast(color, 0.1, dark)).toBeLessThan(3)
      expect(displayInk(color, false)).toBe(color)
    })
  })
}

it('uwzględnia stare zapisy i własne kolory na ciemnej kartce', () => {
  expect(displayInk('rgb(17, 26, 46)', true)).toBe(displayInk(DEFAULT_INK, true))
  expect(brushContrast('#000000', 1, true)).toBeGreaterThanOrEqual(4.5)
  expect(displayInk('#ffdddd', true)).toBe('#ffdddd')
  expect(brushContrast('#ffffff', 1, false)).toBe(1)
})
