export function Callout({ type = 'info', children }: { type?: 'info'|'warn'|'tip'; children: React.ReactNode }) {
  const color = type === 'info' ? 'blue' : type === 'warn' ? 'yellow' : 'emerald'
  return (
    <div className={`my-4 rounded-md border-l-4 p-3 bg-bg-sub/60 border-${color}-400`}>{children}</div>
  )
}

