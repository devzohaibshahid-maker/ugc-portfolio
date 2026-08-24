import type { ReactNode } from 'react'

interface MarqueeProps {
  children: ReactNode
  direction?: 'left' | 'right'
  duration?: number
  gap?: string
  pauseOnHover?: boolean
  className?: string
}

export function Marquee({
  children,
  direction = 'left',
  duration = 40,
  gap = 'gap-5',
  pauseOnHover = true,
  className = '',
}: MarqueeProps) {
  return (
    <div className={`relative w-full overflow-hidden mask-fade-x ${className}`}>
      <div
        className={`flex w-max ${gap} ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''}`}
        style={{
          animation: `${direction === 'left' ? 'marquee' : 'marquee-reverse'} ${duration}s linear infinite`,
        }}
      >
        <div className={`flex shrink-0 ${gap}`}>{children}</div>
        <div className={`flex shrink-0 ${gap}`} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
