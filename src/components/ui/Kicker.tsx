export function Kicker({ children }: { children: string }) {
  return (
    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-lime">
      <span className="h-1.5 w-1.5 rounded-full bg-lime" />
      {children}
    </div>
  )
}
