const GRADIENTS = [
  'from-fuchsia-500/70 via-rose-500/50 to-amber-400/60',
  'from-lime-400/70 via-emerald-500/50 to-cyan-500/60',
  'from-indigo-500/70 via-violet-500/50 to-pink-500/60',
  'from-orange-500/70 via-red-500/50 to-yellow-400/60',
  'from-sky-500/70 via-blue-500/50 to-indigo-500/60',
  'from-teal-400/70 via-lime-500/50 to-yellow-300/60',
]

interface AdClipProps {
  seed?: number
  label?: string
  className?: string
}

export function AdClip({ seed = 0, label = 'AD', className = '' }: AdClipProps) {
  const gradient = GRADIENTS[seed % GRADIENTS.length]

  return (
    <div
      className={`relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-panel-2 ring-1 ring-line ${className}`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} bg-[length:200%_200%] animate-[float_7s_ease-in-out_infinite]`}
      />
      <div className="absolute inset-0 noise-bg opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />

      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-ink/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-bone backdrop-blur-sm">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
        </span>
        {label}
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink/40 ring-1 ring-bone/30 backdrop-blur-sm">
          <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
            <path d="M0 0L14 8L0 16V0Z" fill="#f3f1ec" fillOpacity="0.9" />
          </svg>
        </div>
      </div>

      <div className="absolute inset-x-3 bottom-3 space-y-1.5">
        <div className="h-1.5 w-3/4 rounded-full bg-bone/70" />
        <div className="h-1.5 w-1/2 rounded-full bg-bone/40" />
      </div>
    </div>
  )
}
