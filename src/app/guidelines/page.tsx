import Link from 'next/link'
import type { Route } from 'next'
import { docs } from '@/mocks/content'
import { Prose } from '@/components/content/Prose'

export default function GuidelinesTop() {
  const g = docs.find(d => d.id === 'guidelines-index')!
  return (
    <div>
      <h1 className="text-3xl font-bold">Guidelines</h1>
      <div className="mt-4 max-w-3xl"><Prose md={g.bodyMd} /></div>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <GuidelineCard title="Frontend" href="/guidelines/frontend/page1" desc="コンポーネントとテーマ設計" />
      </div>
    </div>
  )
}

function GuidelineCard({ title, desc, href }: { title: string; desc: string; href: Route }) {
  return (
    <Link href={href} className="rounded-lg border border-[color:rgb(var(--color-border))] p-4 shadow-subtle hover:shadow">
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-text-weak">{desc}</div>
    </Link>
  )
}
