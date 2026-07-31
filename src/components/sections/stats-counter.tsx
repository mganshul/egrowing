import { stats } from "@/lib/constants/stats"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/shared/reveal"
import { AnimatedCounter } from "@/components/shared/animated-counter"

export function StatsCounter() {
  return (
    <section className="bg-muted py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Performance Matrix"
          title="Proven Capability in Numbers"
          description="Real outcomes from our marketplace account management and growth work."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.08}>
              <div className="flex h-full flex-col rounded-3xl border border-black/5 bg-white p-7 shadow-soft">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-accent">
                  <stat.icon className="size-6 text-primary" />
                </div>
                <p className="mt-5 font-heading text-4xl font-bold text-secondary">
                  <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 text-sm font-semibold text-secondary">{stat.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{stat.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
