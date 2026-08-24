import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { AdClip } from '../ui/AdClip'
import { metricTags } from '../../data/content'

function InlineClip({ seed }: { seed: number }) {
  return (
    <span className="relative mx-1.5 inline-block h-[0.9em] w-[1.9em] -translate-y-[0.05em] align-middle overflow-hidden rounded-[0.22em] ring-1 ring-lime/40 sm:h-[0.95em]">
      <span className="absolute inset-0 block">
        <AdClip seed={seed} className="h-full aspect-auto! rounded-[0.22em]" />
      </span>
    </span>
  )
}

export function Hero() {
  const [tagIndex, setTagIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setTagIndex((i) => (i + 1) % metricTags.length), 1800)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20">
      <div className="pointer-events-none absolute inset-0 noise-bg opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-[-10%] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-lime/10 blur-[140px]" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-bone-dim"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
          Direct-response video editor
        </motion.div>

        <h1 className="text-balance font-extrabold leading-[1.05] tracking-tight text-bone text-[13vw] sm:text-6xl md:text-7xl lg:text-[80px]">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="block"
          >
            I cut the
            <InlineClip seed={0} />
            ads.
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="block text-bone-dim"
          >
            You cut the
            <InlineClip seed={3} />
            CPA.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-7 max-w-xl text-balance text-base text-bone-dim sm:text-lg"
        >
          Blending art & marketing to help DTC brands scale with performance-driven video ads.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-9 flex flex-col items-center gap-6 sm:flex-row sm:gap-8"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="group inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 text-base font-bold text-ink transition-transform hover:scale-[1.04]"
          >
            Let's talk
            <svg
              className="transition-transform group-hover:translate-x-0.5"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path d="M3 8h10M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <div className="flex items-center gap-2 text-sm text-bone-dim">
            <span>Optimizing for</span>
            <span className="relative inline-flex h-7 w-16 items-center justify-center overflow-hidden rounded-lg border border-line bg-panel font-mono font-bold text-lime">
              <AnimatePresence mode="wait">
                <motion.span
                  key={metricTags[tagIndex]}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute"
                >
                  {metricTags[tagIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
