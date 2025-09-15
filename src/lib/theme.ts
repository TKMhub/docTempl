import { ThemeName } from '@/config/theme'

const STORAGE_KEY = 'docTempl.theme'

export function getPreferredTheme(): ThemeName {
  // Check localStorage first
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeName | null
    if (saved === 'light' || saved === 'gray') return saved
  }
  // Default baseline is dark gray
  return 'gray'
}

export function applyTheme(theme: ThemeName) {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', theme)
}

export function saveTheme(theme: ThemeName) {
  try { window.localStorage.setItem(STORAGE_KEY, theme) } catch {}
}
