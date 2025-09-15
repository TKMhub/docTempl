"use client"
import { TocItem } from '@/lib/toc'
import { useEffect, useState } from 'react'

export function TOC({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null)

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          setActive(e.target.id)
          break
        }
      }
    }, { rootMargin: '0px 0px -70% 0px', threshold: [0, 1] })
    for (const it of items) {
      const el = document.getElementById(it.id)
      if (el) obs.observe(el)
    }
    return () => obs.disconnect()
  }, [items])

  return (
    <nav aria-label="目次" className="sticky top-24 hidden lg:block">
      <div className="text-xs font-semibold text-text-weak mb-2">On this page</div>
      <ul className="text-sm">
        {items.map(it => (
          <li key={it.id} className={`${it.level === 3 ? 'pl-4' : 'pl-0'} my-1`}>
            <a href={`#${it.id}`} className={`${active === it.id ? 'text-accent' : 'text-text-weak hover:text-text'}`}>{it.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
