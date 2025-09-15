export function PillList({ items }: { items: string[] }) {
  return (
    <div className="mt-6 flex flex-wrap justify-center gap-2">
      {items.map((it, i) => (
        <span key={it} className="rounded-full border border-[color:rgb(var(--color-border))] bg-bg-sub/60 px-3 py-1 text-sm text-text-weak" style={{ animationDelay: `${i * 40}ms` }}>
          {it}
        </span>
      ))}
    </div>
  )
}

