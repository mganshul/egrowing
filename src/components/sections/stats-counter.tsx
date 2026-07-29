import { stats } from "@/lib/constants/stats"
import { Container } from "@/components/shared/container"
import { GradientBlob } from "@/components/shared/gradient-blob"
import { Reveal } from "@/components/shared/reveal"
import { AnimatedCounter } from "@/components/shared/animated-counter"

export function StatsCounter() {
  return (
    <section className="relative overflow-hidden bg-gradient-dark py-20 sm:py-24">
      <div className="bg-grid-pattern absolute inset-0 opacity-[0.06]" />
      <GradientBlob className="top-1/2 left-1/2 size-[32rem] -translate-x-1/2 -translate-y-1/2 opacity-10" />
      <Container className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.08} className="text-center">
            <p className="font-heading text-4xl font-bold text-white sm:text-5xl">
              <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm font-medium text-white/60 sm:text-base">{stat.label}</p>
          </Reveal>
        ))}
      </Container>
    </section>
  )
}
