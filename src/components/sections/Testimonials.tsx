import { Marquee } from '../ui/Marquee'
import { Avatar } from '../ui/Avatar'
import { AdClip } from '../ui/AdClip'
import { testimonials } from '../../data/content'
import { Reveal } from '../ui/Reveal'

function QuoteCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <div className="flex w-[320px] flex-col justify-between gap-6 rounded-3xl border border-line bg-panel p-6 sm:w-[360px]">
      <p className="text-[15px] leading-relaxed text-bone/90">&ldquo;{t.quote}&rdquo;</p>
      <div className="flex items-center gap-3">
        <Avatar name={t.name} className="h-10 w-10 text-sm" />
        <div>
          <div className="text-sm font-semibold text-bone">{t.name}</div>
          <div className="text-xs text-bone-dim">{t.role}</div>
        </div>
      </div>
    </div>
  )
}

const firstRow = testimonials.slice(0, 5)
const secondRow = testimonials.slice(5, 10)

export function Testimonials() {
  return (
    <section id="works" className="relative py-24 sm:py-32">
      <Reveal className="mx-auto mb-14 max-w-2xl px-4 text-center">
        <h2 className="text-balance text-3xl font-extrabold tracking-tight text-bone sm:text-5xl">
          Trusted by DTC brands<br className="hidden sm:block" /> that live and die by CPA.
        </h2>
      </Reveal>

      <div className="flex flex-col gap-5">
        <Marquee direction="left" duration={48}>
          {firstRow.map((t, i) => (
            <div key={t.name} className="flex items-center gap-5">
              <QuoteCard t={t} />
              <AdClip seed={i} className="w-[150px]!" />
            </div>
          ))}
        </Marquee>

        <Marquee direction="right" duration={54}>
          {secondRow.map((t, i) => (
            <div key={t.name} className="flex items-center gap-5">
              <AdClip seed={i + 5} className="w-[150px]!" />
              <QuoteCard t={t} />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
