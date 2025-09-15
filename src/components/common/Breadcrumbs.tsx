import Link from 'next/link'
import type { Route } from 'next'

export function Breadcrumbs({ items }: { items: { label: string; href?: Route }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-text-weak">
      <ol className="flex flex-wrap gap-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1">
            {it.href ? <Link href={it.href} className="hover:text-text">{it.label}</Link> : <span className="text-text">{it.label}</span>}
            {i < items.length - 1 && <span aria-hidden>›</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
