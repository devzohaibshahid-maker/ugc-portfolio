import { journeyBlocks } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { Kicker } from '../ui/Kicker'

function Portrait() {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-line bg-panel-2">
      <div className="absolute inset-0 bg-gradient-to-br from-lime/25 via-transparent to-fuchsia-500/20" />
      <div className="absolute inset-0 noise-bg opacity-30" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[7rem] font-extrabold tracking-tight text-bone/10 sm:text-[9rem]">NG</span>
      </div>
      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl border border-line bg-ink/60 px-4 py-3 backdrop-blur-md">
        <div>
          <div className="text-sm font-bold text-bone">Nikita Ganzina</div>
          <div className="text-xs text-bone-dim">Video Editor · DTC Ads</div>
        </div>
        <span className="h-2 w-2 rounded-full bg-lime" />
      </div>
    </div>
  )
}

export function Journey() {
  return (
    <section id="journey" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal className="lg:sticky lg:top-28">
            <Kicker>Journey</Kicker>
            <h2 className="text-balance text-4xl font-extrabold tracking-tight text-bone sm:text-5xl">
              Hey! I&apos;m Nikita.
            </h2>
            <p className="mt-5 max-w-md text-balance text-bone-dim">
              Ex-lawyer, full-time editor, obsessed with the number next to the video, not just the video itself.
            </p>
            <div className="mt-8">
              <Portrait />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {journeyBlocks.map((block, i) => (
              <Reveal
                key={block.tag}
                delay={(i % 2) * 0.08}
                className={i === journeyBlocks.length - 1 ? 'sm:col-span-2' : ''}
              >
                <div className="h-full rounded-3xl border border-line bg-panel p-6 transition-colors hover:border-lime/40">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-lime">{block.tag}</span>
                  <h3 className="mt-3 text-lg font-bold text-bone">{block.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bone-dim">{block.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
