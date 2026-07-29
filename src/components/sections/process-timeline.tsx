import { processSteps } from "@/lib/constants/process-steps"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/shared/reveal"
import { cn } from "@/lib/utils"

export function ProcessTimeline() {
  return (
    <section className="bg-muted py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Our Process"
          title="A Proven Path From Consultation to Growth"
          description="A structured, repeatable process that takes the guesswork out of scaling on marketplaces."
        />

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-brand-200 via-border to-transparent lg:left-1/2 lg:-translate-x-1/2"
          />
          <ol className="relative flex flex-col gap-10 lg:gap-4">
            {processSteps.map((step, index) => {
              const isEven = index % 2 === 0
              return (
                <li key={step.step} className="relative">
                  <div
                    className={cn(
                      "flex flex-col gap-6 lg:flex-row lg:items-center",
                      !isEven && "lg:flex-row-reverse"
                    )}
                  >
                    <div className={cn("flex-1", isEven ? "lg:text-right lg:pr-14" : "lg:pl-14")}>
                      <Reveal
                        className={cn(
                          "ml-16 rounded-3xl border border-black/5 bg-white p-6 shadow-soft lg:ml-0",
                          isEven ? "lg:ml-auto" : "lg:mr-auto"
                        )}
                      >
                        <span className="font-heading text-sm font-bold text-primary">
                          Step {step.step}
                        </span>
                        <h3 className="mt-1.5 font-heading text-lg font-bold text-secondary">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.description}</p>
                      </Reveal>
                    </div>

                    <div className="absolute top-6 left-6 flex size-12 -translate-x-1/2 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-glow-brand lg:static lg:translate-x-0">
                      <step.icon className="size-5" />
                    </div>

                    <div className="hidden flex-1 lg:block" />
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </Container>
    </section>
  )
}
