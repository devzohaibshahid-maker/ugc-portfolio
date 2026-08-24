import { motion } from 'framer-motion'
import { wordCloud } from '../../data/content'

interface Placement {
  top: string
  left: string
  size: string
  opacity: number
  rotate: number
  duration: number
  delay: number
}

function layout(count: number): Placement[] {
  const placements: Placement[] = []
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2
    const radiusX = 42 + (i % 3) * 6
    const radiusY = 44 + (i % 2) * 8
    const top = 50 + Math.sin(angle) * radiusY
    const left = 50 + Math.cos(angle) * radiusX
    placements.push({
      top: `${top}%`,
      left: `${left}%`,
      size: i % 4 === 0 ? 'text-2xl sm:text-3xl' : i % 3 === 0 ? 'text-lg sm:text-xl' : 'text-sm sm:text-base',
      opacity: i % 4 === 0 ? 0.5 : i % 2 === 0 ? 0.3 : 0.2,
      rotate: ((i * 37) % 20) - 10,
      duration: 5 + (i % 5),
      delay: (i % 7) * 0.3,
    })
  }
  return placements
}

const placements = layout(wordCloud.length)

export function WordCloud() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden mask-fade-y">
      {wordCloud.map((word, i) => {
        const p = placements[i]
        return (
          <motion.span
            key={word}
            className={`absolute -translate-x-1/2 -translate-y-1/2 select-none font-extrabold uppercase tracking-tight text-bone ${p.size}`}
            style={{ top: p.top, left: p.left, opacity: p.opacity, rotate: `${p.rotate}deg` }}
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            {word}
          </motion.span>
        )
      })}
    </div>
  )
}
