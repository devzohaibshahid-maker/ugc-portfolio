import { Marquee } from '../ui/Marquee'
import { clientLogos, portfolioRows } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { Kicker } from '../ui/Kicker'

export function Portfolio() {
  return (
    <section className="relative py-24 sm:py-32">
      <Reveal className="mx-auto mb-14 max-w-xl px-4 text-center">
        <Kicker>Categories</Kicker>
        <h2 className="text-balance text-4xl font-extrabold tracking-tight text-bone sm:text-5xl">
          Ads across every vertical.
        </h2>
      </Reveal>

      <div className="flex flex-col gap-4">
        {portfolioRows.map((row, i) => (
          <Marquee key={i} direction={i % 2 === 0 ? 'left' : 'right'} duration={30 + i * 6} gap="gap-4">
            {row.map((word) => (
              <span
                key={word}
                className="flex shrink-0 items-center rounded-full border border-line bg-panel px-6 py-3 text-lg font-bold text-bone sm:text-2xl"
              >
                {word}
              </span>
            ))}
          </Marquee>
        ))}
      </div>

      <Reveal className="mx-auto mt-24 max-w-5xl px-4">
        <div className="mb-10 text-center">
          <Kicker>Clients</Kicker>
          <h3 className="text-balance text-2xl font-extrabold tracking-tight text-bone sm:text-3xl">
            Brands I&apos;ve helped scale.
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {clientLogos.map((logo) => (
            <div
              key={logo}
              className="flex h-20 items-center justify-center rounded-2xl border border-line bg-panel px-4 text-center text-sm font-bold uppercase tracking-wide text-bone-dim transition-colors hover:border-lime/40 hover:text-bone"
            >
              {logo}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
