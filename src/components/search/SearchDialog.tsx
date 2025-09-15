"use client"
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { search } from '@/lib/search'
import { usePathname } from 'next/navigation'

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState(0)
  const pathname = usePathname()
  useEffect(() => { onClose() }, [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowDown') { e.preventDefault(); setIdx(i => Math.min(i + 1, results.length - 1)) }
      if (e.key === 'ArrowUp') { e.preventDefault(); setIdx(i => Math.max(i - 1, 0)) }
      if (e.key === 'Enter' && results[idx]) {
        window.location.href = results[idx].href
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [idx, onClose])
  const results = q ? search(q) : []
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 grid place-items-start p-4 pt-24 bg-black/40">
      <div className="w-full max-w-xl rounded-lg border border-[color:rgb(var(--color-border))] bg-bg shadow-float">
        <div className="flex items-center gap-2 border-b border-[color:rgb(var(--color-border))] p-3">
          <input
            autoFocus
            value={q}
            onChange={e => { setQ(e.target.value); setIdx(0) }}
            placeholder="検索ワードを入力..."
            className="w-full bg-transparent outline-none text-sm"
            aria-label="検索"
          />
          <button onClick={onClose} className="text-text-weak text-sm">Esc</button>
        </div>
        <ul className="max-h-80 overflow-auto">
          {results.map((r, i) => (
            <li key={r.id} className={`${i === idx ? 'bg-[color:rgb(var(--color-border))]/30' : ''}`}>
              <Link href={r.href} className="block p-3">
                <div className="text-sm font-medium">{r.title} <span className="text-text-weak">— {r.section}</span></div>
                <div className="text-xs text-text-weak line-clamp-2">{r.snippet}</div>
              </Link>
            </li>
          ))}
          {!q && <li className="p-3 text-sm text-text-weak">Cmd/Ctrl+K で検索</li>}
          {q && results.length === 0 && <li className="p-3 text-sm text-text-weak">該当なし</li>}
        </ul>
      </div>
    </div>
  )
}
