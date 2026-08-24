import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { faqs } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { Kicker } from '../ui/Kicker'

function FaqItem({ index, q, a }: { index: number; q: string; a: string }) {
  const [open, setOpen] = useState(index === 0)

  return (
    <div className="border-b border-line py-5">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-4 text-left"
        aria-expanded={open}
      >
        <span className="text-sm font-bold text-bone-dim">{String(index + 1).padStart(2, '0')}</span>
        <span className="flex-1 text-base font-semibold text-bone sm:text-lg">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-bone"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="ml-9 max-w-2xl pt-3 text-sm leading-relaxed text-bone-dim sm:text-base">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQ() {
  return (
    <section id="qa" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4">
        <Reveal className="mb-12 text-center">
          <Kicker>QA</Kicker>
          <h2 className="text-balance text-4xl font-extrabold tracking-tight text-bone sm:text-5xl">
            Questions, answered.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          {faqs.map((f, i) => (
            <FaqItem key={f.q} index={i} q={f.q} a={f.a} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
