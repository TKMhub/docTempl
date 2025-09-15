export function Tag({ label }: { label: string }) {
  return <span className="inline-flex items-center rounded-full border border-[color:rgb(var(--color-border))] bg-bg-sub/60 px-2 py-0.5 text-xs text-text-weak">{label}</span>
}

export function TagList({ tags }: { tags: string[] }) {
  if (!tags?.length) return null
  return (
    <div className="flex flex-wrap gap-2">{tags.map((t) => <Tag key={t} label={t} />)}</div>
  )
}

