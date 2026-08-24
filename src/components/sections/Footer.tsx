import { footerTags } from '../../data/content'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-20">
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex flex-col items-start justify-between gap-8 pb-16 sm:flex-row sm:items-center">
          <div>
            <div className="text-lg font-extrabold tracking-tight text-bone">
              Nikita<span className="text-lime">Ganzina</span>
            </div>
            <p className="mt-2 max-w-xs text-sm text-bone-dim">
              Direct-response video editing for DTC brands that want to scale.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {footerTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line px-3 py-1 text-xs font-semibold uppercase tracking-wide text-bone-dim"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-col gap-2 text-sm text-bone-dim">
            <a href="#terms" className="transition-colors hover:text-bone">
              Terms
            </a>
            <a href="#privacy" className="transition-colors hover:text-bone">
              Privacy
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line py-5 text-xs text-bone-dim">
          <span>2010 — 2025</span>
          <span>&copy; All rights reserved</span>
        </div>
      </div>

      <div className="pointer-events-none select-none overflow-hidden pt-4">
        <div className="mask-fade-x">
          <h2 className="whitespace-nowrap px-4 text-center text-[18vw] font-extrabold leading-none tracking-tighter text-bone/5 sm:text-[13vw]">
            Nikita Ganzina · Nikita Ganzina ·
          </h2>
        </div>
      </div>
    </footer>
  )
}
