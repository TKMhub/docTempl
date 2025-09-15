"use client"
import { useRef, useState } from 'react'

export function CodeBlock({ code, lang }: { code: string; lang?: string }) {
  const preRef = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch {}
  }
  return (
    <div className="relative group">
      <pre ref={preRef} className="prose-basic"><code>{code}</code></pre>
      <button onClick={onCopy} className="absolute top-2 right-2 rounded-md bg-bg-sub/80 px-2 py-1 text-xs border border-[color:rgb(var(--color-border))]">{copied ? 'Copied' : 'Copy'}</button>
    </div>
  )
}

