import { Check } from "lucide-react"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { ConsultationForm } from "@/components/forms/consultation-form"

const trustPoints = [
  "Dedicated account manager from day one",
  "Custom growth roadmap for your marketplaces",
  "Response within one business day",
]

export function HomeConsultation() {
  return (
    <section className="bg-muted py-20 sm:py-24">
      <Container className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-accent px-4 py-1.5 text-xs font-semibold tracking-wide text-accent-foreground uppercase">
            <span className="size-1.5 rounded-full bg-primary" />
            Get In Touch
          </span>
          <h2 className="text-3xl leading-tight font-bold tracking-tight text-secondary sm:text-4xl">
            Book a Free Consultation
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-500 sm:text-lg">
            Tell us about your business goals. Our team will review your requirements and connect
            with you within 24 hours.
          </p>

          <ul className="mt-8 space-y-3">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-ink-600">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                {point}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-3xl border border-black/5 bg-white p-7 shadow-soft">
            <ConsultationForm />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
