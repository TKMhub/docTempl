"use client"
import { useEffect, useState } from 'react'
import { applyTheme, getPreferredTheme, saveTheme } from '@/lib/theme'
import type { ThemeName } from '@/config/theme'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeName>('light')

  useEffect(() => {
    const t = getPreferredTheme()
    setTheme(t)
    applyTheme(t)
  }, [])

  const toggle = () => {
    const next: ThemeName = theme === 'light' ? 'gray' : 'light'
    setTheme(next)
    applyTheme(next)
    saveTheme(next)
  }

  return (
    <button
      aria-label="テーマ切替"
      onClick={toggle}
      className="inline-flex items-center gap-2 rounded-md border border-[color:rgb(var(--color-border))] bg-bg-sub/60 px-3 py-1.5 text-sm hover:bg-bg-sub/80"
    >
      {theme === 'light' ? (
        <Moon className="h-4 w-4" aria-hidden />
      ) : (
        <Sun className="h-4 w-4" aria-hidden />
      )}
      {theme === 'light' ? 'Light' : 'Dark'}
    </button>
  )
}
