import { useCallback, useState } from 'react'
import { DEFAULT_INK } from '../utils/themeColors'

export type BrushSettings = {
  color: string
  width: number
  opacity: number
}

export const BRUSH_SWATCHES = [
  { color: DEFAULT_INK, name: 'Atrament' },
  { color: '#6b7078', name: 'Ołówek' },
  { color: '#08756f', name: 'Turkus' },
  { color: '#2f8fc9', name: 'Błękit' },
  { color: '#1c7044', name: 'Zieleń' },
  { color: '#d4402c', name: 'Cynober' },
  { color: '#b4480d', name: 'Sepia' },
  { color: '#6a3fb5', name: 'Fiolet' },
]

export const DEFAULT_BRUSH: BrushSettings = { color: DEFAULT_INK, width: 6, opacity: 1 }

const STORAGE_KEY = 'drawing-brush-settings'

function readStored(): BrushSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_BRUSH
    const parsed = JSON.parse(raw) as Partial<BrushSettings>
    return {
      color: typeof parsed.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(parsed.color) ? parsed.color : DEFAULT_BRUSH.color,
      width: Number.isFinite(parsed.width) ? Math.min(40, Math.max(1, Number(parsed.width))) : DEFAULT_BRUSH.width,
      opacity: Number.isFinite(parsed.opacity) ? Math.min(1, Math.max(0.1, Number(parsed.opacity))) : DEFAULT_BRUSH.opacity,
    }
  } catch {
    return DEFAULT_BRUSH
  }
}

export function useBrushSettings() {
  const [brush, setBrushState] = useState<BrushSettings>(readStored)

  const setBrush = useCallback((next: BrushSettings) => {
    setBrushState(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Prywatne okno — pędzel zadziała, tylko nie przetrwa odświeżenia.
    }
  }, [])

  return { brush, setBrush }
}
