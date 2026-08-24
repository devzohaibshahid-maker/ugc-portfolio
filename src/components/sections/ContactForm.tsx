import { useState } from 'react'
import { motion } from 'framer-motion'
import { WordCloud } from './WordCloud'
import { Kicker } from '../ui/Kicker'
import { Reveal } from '../ui/Reveal'

const BUDGET_MIN = 500
const BUDGET_MAX = 10000
const BUDGET_STEP = 250

export function ContactForm() {
  const [budget, setBudget] = useState(2000)
  const [videos, setVideos] = useState(8)
  const [agreed, setAgreed] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!agreed) return
    setSent(true)
  }

  const pct = ((budget - BUDGET_MIN) / (BUDGET_MAX - BUDGET_MIN)) * 100

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <WordCloud />

      <div className="relative mx-auto max-w-2xl px-4">
        <Reveal className="mb-10 text-center">
          <Kicker>Get in touch</Kicker>
          <h2 className="text-balance text-4xl font-extrabold tracking-tight text-bone sm:text-5xl">
            Let&apos;s make your next winner.
          </h2>
          <p className="mt-4 text-balance text-bone-dim">
            Tell me your budget and volume — I&apos;ll get back to you within 24 hours.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[2rem] border border-line bg-panel/80 p-6 backdrop-blur-xl sm:p-8">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3 py-10 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lime text-ink">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l5 5L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-bone">Message sent!</h3>
                <p className="max-w-sm text-sm text-bone-dim">
                  Thanks for reaching out — I&apos;ll reply within 24 hours to set up a call.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-7">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <label className="text-sm font-semibold text-bone">Budget per video</label>
                    <span className="rounded-full bg-lime/15 px-3 py-1 text-sm font-bold text-lime">
                      ${budget.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={BUDGET_MIN}
                    max={BUDGET_MAX}
                    step={BUDGET_STEP}
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-line accent-lime"
                    style={{
                      background: `linear-gradient(to right, #d7f24a ${pct}%, #2a2a2e ${pct}%)`,
                    }}
                  />
                  <div className="mt-1.5 flex justify-between text-xs text-bone-dim">
                    <span>${BUDGET_MIN.toLocaleString()}</span>
                    <span>${BUDGET_MAX.toLocaleString()}+</span>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-bone" htmlFor="videos">
                    Ad videos a month
                  </label>
                  <input
                    id="videos"
                    type="number"
                    min={1}
                    max={100}
                    value={videos}
                    onChange={(e) => setVideos(Number(e.target.value))}
                    className="w-full rounded-2xl border border-line bg-panel-2 px-4 py-3 text-bone outline-none transition-colors focus:border-lime"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-line bg-panel-2 px-4 py-3 text-bone outline-none transition-colors focus:border-lime placeholder:text-bone-dim"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email address"
                    className="w-full rounded-2xl border border-line bg-panel-2 px-4 py-3 text-bone outline-none transition-colors focus:border-lime placeholder:text-bone-dim"
                  />
                </div>

                <textarea
                  rows={3}
                  placeholder="Tell me a bit about your brand and offer..."
                  className="w-full resize-none rounded-2xl border border-line bg-panel-2 px-4 py-3 text-bone outline-none transition-colors focus:border-lime placeholder:text-bone-dim"
                />

                <label className="flex cursor-pointer items-start gap-3 text-sm text-bone-dim">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-line accent-lime"
                  />
                  <span>
                    I agree to the{' '}
                    <a href="#terms" className="text-bone underline underline-offset-2">
                      Terms
                    </a>{' '}
                    and{' '}
                    <a href="#privacy" className="text-bone underline underline-offset-2">
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!agreed}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-base font-bold text-ink transition-transform enabled:hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Send
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
