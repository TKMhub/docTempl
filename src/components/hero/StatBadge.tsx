export function StatBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[color:rgb(var(--color-border))] bg-bg-sub/40 px-4 py-3 text-center shadow-subtle">
      <div className="text-2xl font-bold text-text">{value}</div>
      <div className="text-xs text-text-weak">{label}</div>
    </div>
  )
}

