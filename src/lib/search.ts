import { docs } from '@/mocks/content'
import type { Route } from 'next'

export type SearchItem = {
  id: string
  title: string
  section: string
  snippet: string
  href: Route
}

function normalize(s: string) { return s.toLowerCase() }

export function search(query: string): SearchItem[] {
  const q = normalize(query.trim())
  if (!q) return []
  const results: SearchItem[] = []
  for (const d of docs) {
    const hay = `${d.title}\n${d.subtitle ?? ''}\n${d.bodyMd}`.toLowerCase()
    const idx = hay.indexOf(q)
    if (idx >= 0) {
      const start = Math.max(0, idx - 40)
      const end = Math.min(hay.length, idx + q.length + 60)
      const snippet = hay.slice(start, end).replaceAll('\n', ' ')
      let href: Route = '/'
      if (d.id === 'guidelines-index') href = '/guidelines'
      else if (d.id.startsWith('frontend/')) href = `/guidelines/${d.id}` as Route
      const item: SearchItem = {
        id: d.id,
        title: d.title,
        section: d.section,
        snippet,
        href,
      }
      results.push(item)
    }
  }
  return results.slice(0, 8)
}
