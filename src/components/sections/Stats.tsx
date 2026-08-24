import { stats } from '../../data/content'
import { useCountUp } from '../../hooks/useCountUp'
import { Reveal } from '../ui/Reveal'

function Stat({ stat, delay }: { stat: (typeof stats)[number]; delay: number }) {
  const { ref, value } = useCountUp(stat.value)

  return (
    <Reveal delay={delay} className="flex flex-1 flex-col items-center gap-2 px-6 py-8 text-center sm:items-start sm:text-left">
      <div className="text-4xl font-extrabold tracking-tight text-bone sm:text-6xl">
        {stat.prefix}
        <span ref={ref}>{value}</span>
        {stat.suffix}
      </div>
      <div className="text-sm text-bone-dim sm:text-base">{stat.label}</div>
    </Reveal>
  )
}

export function Stats() {
  return (
    <section className="relative border-y border-line bg-panel/40">
      <div className="mx-auto flex max-w-5xl flex-col divide-y divide-line px-4 sm:flex-row sm:divide-x sm:divide-y-0">
        {stats.map((s, i) => (
          <Stat key={s.label} stat={s} delay={i * 0.1} />
        ))}
      </div>
    </section>
  )
}
