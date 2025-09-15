"use client"
import Link from 'next/link'
import type { Route } from 'next'
import { usePathname } from 'next/navigation'
import { navTree } from '@/mocks/content'

export function SidebarNav() {
  const pathname = usePathname()
  return (
    <nav aria-label="サイドバー" className="text-sm">
      {navTree.map((group) => (
        <div key={group.id} className="mb-6">
          <div className="mb-2 font-semibold text-text">{group.title}</div>
          {group.children?.map((child: any) => (
            <div key={child.id} className="mb-2">
              <div className="mb-1 text-text-weak">{child.title}</div>
              <ul className="ml-3 border-l border-[color:rgb(var(--color-border))]">
                {child.children?.map((leaf: any) => {
                  const href = `/guidelines/${leaf.id}` as Route
                  const active = pathname === href
                  return (
                    <li key={leaf.id} className="pl-3">
                      <Link href={href} className={`block py-1 ${active ? 'text-accent font-medium' : 'text-text-weak hover:text-text'}`}>{leaf.title}</Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </nav>
  )
}
