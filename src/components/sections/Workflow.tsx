import { workflowSteps } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { Kicker } from '../ui/Kicker'
import { OrbitingKeywords } from '../ui/OrbitingKeywords'

export function Workflow() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4">
        <Reveal className="mx-auto mb-16 max-w-xl text-center">
          <Kicker>How it works</Kicker>
          <h2 className="text-balance text-4xl font-extrabold tracking-tight text-bone sm:text-5xl">
            From brief to winning ad.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6">
          {workflowSteps.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.12} className="flex flex-col items-center text-center">
              <OrbitingKeywords
                keywords={step.keywords}
                size={200}
                radius={88}
                reverse={i % 2 === 1}
                centerLabel={step.step}
              />
              <h3 className="mt-8 text-lg font-bold text-bone">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-bone-dim">{step.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
