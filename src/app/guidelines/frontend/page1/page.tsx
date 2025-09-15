"use client"
import { Breadcrumbs } from '@/components/common/Breadcrumbs'
import { SidebarNav } from '@/components/common/SidebarNav'
import { TOC } from '@/components/common/TOC'
import { Prose } from '@/components/content/Prose'
import { TagList } from '@/components/content/Tag'
import { RelatedPosts } from '@/components/content/RelatedPosts'
import { docs } from '@/mocks/content'
import { extractToc } from '@/lib/toc'
import { useEffect } from 'react'
import Link from 'next/link'

export default function FrontendPage1() {
  const doc = docs.find(d => d.id === 'frontend/page1')!
  const toc = extractToc(doc.bodyMd)

  // Keyboard shortcuts: [ ] and g h
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '[') { e.preventDefault(); /* prev none for demo */ }
      if (e.key === ']') { e.preventDefault(); /* next none for demo */ }
      if ((e.key === 'h' || e.key === 'H') && (window as any)._gh) {
        // no-op
      }
      if (e.key.toLowerCase() === 'h' && (e as any).gPressed) {
        window.location.href = '/'
      }
      if (e.key.toLowerCase() === 'g') { (e as any).gPressed = true; setTimeout(() => { (e as any).gPressed = false }, 800) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)_240px]">
      <aside className="lg:sticky lg:top-24 lg:h-[calc(100dvh-96px)] lg:overflow-auto lg:pr-2"><SidebarNav /></aside>
      <article>
        <Breadcrumbs items={[
          { label: 'Home', href: '/' },
          { label: 'Guidelines', href: '/guidelines' },
          { label: 'Frontend', href: '/guidelines/frontend/page1' },
          { label: 'Page' },
        ]} />
        <h1 className="mt-3 text-3xl font-bold">{doc.title}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-text-weak">
          <span>著者: {doc.author}</span>
          <span>更新: {new Date(doc.updatedAt).toLocaleDateString('ja-JP')}</span>
          <TagList tags={doc.tags} />
        </div>
        <div className="mt-6"><Prose md={doc.bodyMd} /></div>
        <RelatedPosts ids={doc.relatedIds} />
        <div className="mt-10 flex justify-between text-sm">
          <span className="text-text-weak">—</span>
          <Link href="/guidelines" className="text-accent">Guidelines へ戻る →</Link>
        </div>
      </article>
      <aside>
        <TOC items={toc} />
      </aside>
    </div>
  )
}

