interface OrbitingKeywordsProps {
  keywords: string[]
  size?: number
  radius?: number
  reverse?: boolean
  centerLabel?: string
}

export function OrbitingKeywords({
  keywords,
  size = 220,
  radius = 96,
  reverse = false,
  centerLabel,
}: OrbitingKeywordsProps) {
  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <div className="absolute inset-0 rounded-full border border-dashed border-line" />

      <div
        className="absolute inset-0"
        style={{ animation: `${reverse ? 'spin-reverse' : 'spin'} 22s linear infinite` }}
      >
        {keywords.map((kw, i) => {
          const angle = (360 / keywords.length) * i
          return (
            <div
              key={kw}
              className="absolute left-1/2 top-1/2 h-0 w-0"
              style={{ transform: `rotate(${angle}deg) translate(${radius}px) rotate(${-angle}deg)` }}
            >
              <div
                className="-translate-x-1/2 -translate-y-1/2"
                style={{ animation: `${reverse ? 'spin' : 'spin-reverse'} 22s linear infinite` }}
              >
                <span className="whitespace-nowrap rounded-full border border-line bg-panel px-3 py-1.5 text-xs font-semibold text-bone shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                  {kw}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {centerLabel && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-lime text-center text-xs font-extrabold uppercase leading-tight text-ink">
            {centerLabel}
          </div>
        </div>
      )}
    </div>
  )
}
