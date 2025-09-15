'use client';
import { Hero } from '@/components/hero/Hero'
import { PillList } from '@/components/hero/PillList'
import { docs } from '@/mocks/content'
import { Prose } from '@/components/content/Prose'

export default function Page() {
  const intro = docs.find(d => d.id === 'landing-intro')!
  return (
    <div>
      <Hero />
      <section id="about" className="mx-auto max-w-3xl">
        <PillList items={["Next.js", "TypeScript", "Tailwind", "テーマ", "検索", "TOC"]} />
        <div className="mt-8">
          <Prose md={intro.bodyMd} />
        </div>
      </section>
    </div>
  )
}

