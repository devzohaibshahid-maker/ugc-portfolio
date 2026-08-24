import { pillars } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { Kicker } from '../ui/Kicker'

export function Pillars() {
  return (
    <section id="pillars" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4">
        <Reveal className="mx-auto mb-14 max-w-xl text-center">
          <Kicker>Core Principles</Kicker>
          <h2 className="text-balance text-4xl font-extrabold tracking-tight text-bone sm:text-5xl">
            Three pillars behind every edit.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.number} delay={i * 0.1} className="group h-full">
              <div className="flex h-full flex-col rounded-3xl border border-line bg-panel p-7 transition-colors group-hover:border-lime/40">
                <span className="text-sm font-bold text-lime">{p.number}</span>
                <h3 className="mt-4 text-xl font-bold text-bone">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-bone-dim">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
