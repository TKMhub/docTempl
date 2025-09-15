"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useScrollDirection } from '@/lib/scroll'
import { ThemeToggle } from './ThemeToggle'
import { useEffect, useRef, useState } from 'react'
import { Menu, Search } from 'lucide-react'

export function Header() {
  const dir = useScrollDirection({ threshold: 8, throttleMs: 450 })
  const hidden = dir === 'down'
  const pathname = usePathname()
  const [showMenu, setShowMenu] = useState(false)
  const searchRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => { setShowMenu(false) }, [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className={`sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-bg-header ${hidden ? '-translate-y-full' : 'translate-y-0'} transition-transform duration-400 ease-swift`}
      role="banner"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="font-bold text-lg tracking-tight text-text">
            {process.env.NEXT_PUBLIC_BRAND?.toUpperCase() || 'Simpro'}
          </Link>
          
          <nav aria-label="Primary" className="hidden md:flex items-center gap-4 text-sm text-text-weak">
          <span>-</span>
            <Link href="/guidelines" className="hover:text-text">Guidelines</Link>
          </nav>
        </div>
        <div className="flex items-center gap-2 min-w-0">
          <div className="relative hidden sm:block w-56 md:w-72">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-text-weak" aria-hidden />
            <input
              ref={searchRef}
              type="search"
              placeholder="検索 (⌘K)"
              className="w-full rounded-md border border-[color:rgb(var(--color-border))] bg-bg-sub/60 pl-8 pr-3 py-1.5 text-sm text-text placeholder:text-text-weak/70 outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50"
              aria-label="検索"
            />
          </div>
          <ThemeToggle />
          <button
            aria-label="メニューを開く"
            className="md:hidden rounded-md border border-[color:rgb(var(--color-border))] bg-bg-sub/60 px-2 py-1"
            aria-expanded={showMenu}
            onClick={() => setShowMenu(v => !v)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      {showMenu && (
        <div className="md:hidden border-t border-[color:rgb(var(--color-border))] bg-bg/80 px-4 pb-4">
          <div className="mt-3">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-text-weak" aria-hidden />
              <input
                ref={searchRef}
                type="search"
                placeholder="検索 (⌘K)"
                className="w-full rounded-md border border-[color:rgb(var(--color-border))] bg-bg-sub/60 pl-8 pr-3 py-2 text-sm text-text placeholder:text-text-weak/70 outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/50"
                aria-label="検索"
              />
            </div>
          </div>
          <div className="mt-2 flex flex-col text-sm">
            <Link href="/guidelines" className="py-2">Guidelines</Link>
          </div>
        </div>
      )}
    </header>
  )
}
