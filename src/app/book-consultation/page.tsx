import type { Metadata } from "next"
import { CheckCircle2, ShieldCheck, Star } from "lucide-react"
import { PageHero } from "@/components/shared/page-hero"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { ConsultationForm } from "@/components/forms/consultation-form"

export const metadata: Metadata = {
  title: "Book a Free Consultation",
  description:
    "Schedule a free consultation with our ecommerce experts and get a tailored growth roadmap for your brand.",
  alternates: { canonical: "/book-consultation" },
}

const benefits = [
  "A tailored growth roadmap for your marketplace(s) of choice",
  "A free audit of your current listings, pricing and ad performance",
  "Clear next steps — no obligation, no pressure",
  "Direct conversation with a category specialist, not a sales rep",
]

export default function BookConsultationPage() {
  return (
    <>
      <PageHero
        eyebrow="Free Consultation"
        title="Get a Tailored Ecommerce Growth Roadmap — Free"
        description="Tell us about your brand and goals. A category specialist will review your marketplace presence and get back to you within one business day."
        crumb="Book Consultation"
      />

      <section className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <Reveal className="order-2 lg:order-1 lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              <div className="rounded-3xl border border-black/5 bg-white p-7 shadow-soft">
                <p className="font-heading text-base font-bold text-secondary">What You&apos;ll Get</p>
                <ul className="mt-5 space-y-4">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                      <span className="text-sm leading-relaxed text-ink-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative overflow-hidden rounded-3xl bg-gradient-dark p-7">
                <div className="bg-grid-pattern absolute inset-0 opacity-[0.08]" />
                <div className="relative">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/80">
                    &ldquo;The consultation call alone gave us a clearer roadmap than three months of
                    trial and error on our own.&rdquo;
                  </p>
                  <p className="mt-4 text-xs font-semibold text-white/60">
                    Ritika Sharma, Founder — Vaana Organics
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-3xl border border-black/5 bg-muted p-6">
                <ShieldCheck className="size-8 shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-ink-500">
                  100% free, no-obligation consultation. We only take on brands we&apos;re confident we can
                  help grow.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-3">
            <div className="rounded-4xl border border-black/5 bg-white p-8 shadow-soft-lg sm:p-10">
              <h2 className="font-heading text-2xl font-bold text-secondary">
                Tell Us About Your Brand
              </h2>
              <p className="mt-2 text-sm text-ink-500">
                Takes less than 2 minutes. We&apos;ll follow up to schedule your free call.
              </p>
              <div className="mt-8">
                <ConsultationForm />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
