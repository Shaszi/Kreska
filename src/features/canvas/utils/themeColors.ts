import { blendHex, contrastRatio } from '../../../utils/contrast'

export const LIGHT_SHEET = { background: '#ffffff', guide: '#2268b4', start: '#1c7044' }
export const DARK_SHEET = { background: '#141e30', guide: '#74baff', start: '#63e5a5' }
export const DEFAULT_INK = '#111a2e'

const darkSwatches: Record<string, string> = {
  [DEFAULT_INK]: '#e8ecf5',
  '#6b7078': '#abb6ca',
  '#08756f': '#49d4c8',
  '#2f8fc9': '#65ceff',
  '#1c7044': '#76d498',
  '#d4402c': '#ff897b',
  '#b4480d': '#f6ab72',
  '#6a3fb5': '#be9aff',
}

// Zmiana dotyczy tylko podglądu. W modelu kreski pozostaje oryginalny kolor.
export function displayInk(color: string, dark: boolean): string {
  if (!dark) return color
  const hex = color.toLowerCase()
  if (hex === 'rgb(17, 26, 46)') return darkSwatches[DEFAULT_INK]
  if (!/^#[a-f0-9]{6}$/.test(hex)) return color
  if (darkSwatches[hex]) return darkSwatches[hex]
  return contrastRatio(hex, DARK_SHEET.background) < 4.5 ? blendHex('#ffffff', hex, 0.6) : hex
}

export function brushContrast(color: string, opacity: number, dark: boolean): number {
  const { background } = dark ? DARK_SHEET : LIGHT_SHEET
  return contrastRatio(blendHex(displayInk(color, dark), background, opacity), background)
}
