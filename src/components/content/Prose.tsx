import { slug } from '@/lib/toc'
import { CodeBlock } from './CodeBlock'

// Minimal markdown renderer for H1-4, lists, code fences, paragraphs, blockquote, links
export function Prose({ md }: { md: string }) {
  const blocks = parseMarkdown(md)
  return (
    <div className="prose-basic">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h1': return <h1 key={i} id={b.id}>{b.text}</h1>
          case 'h2': return <h2 key={i} id={b.id}>{b.text}</h2>
          case 'h3': return <h3 key={i} id={b.id}>{b.text}</h3>
          case 'h4': return <h4 key={i} id={b.id}>{b.text}</h4>
          case 'p': return <p key={i} dangerouslySetInnerHTML={{ __html: b.html! }} />
          case 'ul': return <ul key={i}>{b.items!.map((it, j) => <li key={j} dangerouslySetInnerHTML={{ __html: it }} />)}</ul>
          case 'ol': return <ol key={i}>{b.items!.map((it, j) => <li key={j} dangerouslySetInnerHTML={{ __html: it }} />)}</ol>
          case 'code': return <CodeBlock key={i} code={b.code!} lang={b.lang} />
          case 'blockquote': return <blockquote key={i} dangerouslySetInnerHTML={{ __html: b.html! }} />
          case 'hr': return <hr key={i} />
          default: return null
        }
      })}
    </div>
  )
}

type Block =
  | { type: 'h1'|'h2'|'h3'|'h4'; text: string; id: string }
  | { type: 'p'|'blockquote'|'hr'; html?: string }
  | { type: 'ul'|'ol'; items?: string[] }
  | { type: 'code'; code: string; lang?: string }

function inline(md: string) {
  // links [text](url)
  let html = md
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
  return html
}

function parseMarkdown(md: string): Block[] {
  const lines = md.split(/\r?\n/)
  const out: Block[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (/^#\s+/.test(line)) { const t = line.replace(/^#\s+/, ''); out.push({ type: 'h1', text: t, id: slug(t) }); i++; continue }
    if (/^##\s+/.test(line)) { const t = line.replace(/^##\s+/, ''); out.push({ type: 'h2', text: t, id: slug(t) }); i++; continue }
    if (/^###\s+/.test(line)) { const t = line.replace(/^###\s+/, ''); out.push({ type: 'h3', text: t, id: slug(t) }); i++; continue }
    if (/^####\s+/.test(line)) { const t = line.replace(/^####\s+/, ''); out.push({ type: 'h4', text: t, id: slug(t) }); i++; continue }
    if (/^>\s?/.test(line)) { let buf = line.replace(/^>\s?/, ''); i++; while (i < lines.length && /^>\s?/.test(lines[i])) { buf += ' ' + lines[i].replace(/^>\s?/, '') ; i++ } out.push({ type: 'blockquote', html: inline(buf.trim()) }); continue }
    if (/^---+$/.test(line)) { out.push({ type: 'hr' }); i++; continue }
    if (/^```/.test(line)) { const lang = line.replace(/^```/, '').trim() || undefined; i++; let code = '' ; while (i < lines.length && !/^```/.test(lines[i])) { code += lines[i] + '\n'; i++ } i++; out.push({ type: 'code', code: code.replace(/\n$/, ''), lang }); continue }
    if (/^\s*[-*]\s+/.test(line)) { const items: string[] = []; let j = i; while (j < lines.length && /^\s*[-*]\s+/.test(lines[j])) { items.push(inline(lines[j].replace(/^\s*[-*]\s+/, ''))); j++ } out.push({ type: 'ul', items }); i = j; continue }
    if (/^\s*\d+\.\s+/.test(line)) { const items: string[] = []; let j = i; while (j < lines.length && /^\s*\d+\.\s+/.test(lines[j])) { items.push(inline(lines[j].replace(/^\s*\d+\.\s+/, ''))); j++ } out.push({ type: 'ol', items }); i = j; continue }
    // paragraph
    if (line.trim().length === 0) { i++; continue }
    let p = line
    i++
    while (i < lines.length && lines[i].trim().length > 0) { p += ' ' + lines[i]; i++ }
    out.push({ type: 'p', html: inline(p) })
  }
  return out
}

