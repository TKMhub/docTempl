import Link from 'next/link'
import type { Route } from 'next'
import { docs } from '@/mocks/content'

export function RelatedPosts({ ids }: { ids?: string[] }) {
  if (!ids || ids.length === 0) return null
  const related = docs.filter(d => ids.includes(d.id))
  if (related.length === 0) return null
  return (
    <div className="mt-10">
      <h3 className="text-lg font-semibold mb-3">関連記事</h3>
      <ul className="list-disc ml-6">
        {related.map(r => {
          const href: Route = r.id.startsWith('frontend/') ? `/guidelines/${r.id}` as Route : '/'
          return <li key={r.id}><Link href={href}>{r.title}</Link></li>
        })}
      </ul>
    </div>
  )
}
