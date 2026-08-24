import { Reveal } from '../ui/Reveal'

export function Statement() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/10 blur-[130px]" />
      <div className="relative mx-auto max-w-3xl px-4 text-center">
        <Reveal>
          <h2 className="text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-bone sm:text-6xl">
            I hate <span className="text-lime">&ldquo;Overpromising.&rdquo;</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-balance text-bone-dim">
            No fake case studies, no vanity metrics. Just honest iteration until we find the creative that actually
            moves your numbers.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 text-base font-bold text-ink transition-transform hover:scale-[1.04]"
          >
            Let's talk
          </a>
        </Reveal>
      </div>
    </section>
  )
}
