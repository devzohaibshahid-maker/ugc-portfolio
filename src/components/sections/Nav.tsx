import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { nav } from '../../data/content'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5">
      <div
        className={`flex w-full max-w-5xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'border-line bg-ink/80 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            handleClick('#home')
          }}
          className="text-[15px] font-extrabold tracking-tight text-bone"
        >
          Nikita<span className="text-lime">Ganzina</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault()
                handleClick(item.href)
              }}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-bone-dim transition-colors hover:bg-panel hover:text-bone"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#qa"
          onClick={(e) => {
            e.preventDefault()
            handleClick('#contact')
          }}
          className="hidden shrink-0 items-center rounded-full bg-lime px-4 py-2 text-sm font-bold text-ink transition-transform hover:scale-[1.04] md:flex"
        >
          Let's talk
        </a>

        <button
          aria-label="Toggle menu"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full border border-line md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <motion.span
            animate={{ rotate: open ? 45 : 0, y: open ? 5.5 : 0 }}
            className="h-[1.5px] w-4 bg-bone"
          />
          <motion.span
            animate={{ opacity: open ? 0 : 1 }}
            className="h-[1.5px] w-4 bg-bone"
          />
          <motion.span
            animate={{ rotate: open ? -45 : 0, y: open ? -5.5 : 0 }}
            className="h-[1.5px] w-4 bg-bone"
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-4 right-4 top-[72px] flex flex-col gap-1 rounded-3xl border border-line bg-ink/95 p-3 backdrop-blur-xl md:hidden"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleClick(item.href)
                }}
                className="rounded-2xl px-4 py-3 text-base font-medium text-bone-dim hover:bg-panel hover:text-bone"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                handleClick('#contact')
              }}
              className="mt-1 rounded-2xl bg-lime px-4 py-3 text-center text-base font-bold text-ink"
            >
              Let's talk
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
