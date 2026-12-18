import { useState, useSyncExternalStore } from 'react'

export type ThemeMode = 'light' | 'dark' | 'auto'

// Ten sam klucz czyta skrypt w index.html, który ustawia motyw przed pierwszym malowaniem.
const STORAGE_KEY = 'theme'

export function parseTheme(value: string | null): ThemeMode {
  return value === 'light' || value === 'dark' ? value : 'auto'
}

function readTheme(): ThemeMode {
  try {
    return parseTheme(localStorage.getItem(STORAGE_KEY))
  } catch {
    return 'auto'
  }
}

function applyTheme(mode: ThemeMode) {
  if (mode === 'auto') delete document.documentElement.dataset.theme
  else document.documentElement.dataset.theme = mode
  window.dispatchEvent(new Event('kreska:theme'))
  try {
    if (mode === 'auto') localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, mode)
  } catch {
    // Bez localStorage motyw działa do odświeżenia strony.
  }
}

function subscribeTheme(notify: () => void) {
  const system = window.matchMedia('(prefers-color-scheme: dark)')
  system.addEventListener('change', notify)
  window.addEventListener('kreska:theme', notify)
  return () => {
    system.removeEventListener('change', notify)
    window.removeEventListener('kreska:theme', notify)
  }
}

function isDark() {
  const mode = parseTheme(document.documentElement.dataset.theme ?? null)
  return mode === 'dark' || (mode === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)
}

export function useDarkTheme() {
  return useSyncExternalStore(subscribeTheme, isDark, () => false)
}

export function useTheme(): [ThemeMode, (mode: ThemeMode) => void] {
  const [mode, setMode] = useState(readTheme)
  return [
    mode,
    (next) => {
      applyTheme(next)
      setMode(next)
    },
  ]
}
