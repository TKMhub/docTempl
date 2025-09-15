export type TocItem = { id: string; text: string; level: 2 | 3 }

// Extract H2/H3 from Markdown
export function extractToc(md: string): TocItem[] {
  const lines = md.split(/\r?\n/)
  const items: TocItem[] = []
  for (const line of lines) {
    if (line.startsWith('## ')) {
      const text = line.replace(/^##\s+/, '').trim()
      const id = slug(text)
      items.push({ id, text, level: 2 })
    } else if (line.startsWith('### ')) {
      const text = line.replace(/^###\s+/, '').trim()
      const id = slug(text)
      items.push({ id, text, level: 3 })
    }
  }
  return items
}

export function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

