import Link from "next/link"
import { ArrowRight, Compass, Handshake, Sparkles, Target } from "lucide-react"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { Button } from "@/components/ui/button"

const values = [
  { title: "Client-First", icon: Handshake },
  { title: "Data Driven", icon: Target },
  { title: "Innovation", icon: Sparkles },
  { title: "Integrity", icon: Compass },
]

export function AboutPreview() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-accent px-4 py-1.5 text-xs font-semibold tracking-wide text-accent-foreground uppercase">
            <span className="size-1.5 rounded-full bg-primary" />
            Who We Are
          </span>
          <h2 className="text-3xl leading-tight font-bold tracking-tight text-secondary sm:text-4xl">
            A Strategic Ecommerce Growth Partner — Not Just a Service Vendor
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-500 sm:text-lg">
            E-Growing Solutions is a complete ecommerce consulting and marketplace management company
            helping startups, SMEs, D2C brands and enterprises launch, manage, optimize and scale their
            online business across multiple marketplaces. We don&apos;t just provide services — we become
            your dedicated ecommerce growth partner.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-500 sm:text-lg">
            Founded by <span className="font-semibold text-secondary">[Founder Name]</span>,{" "}
            <span className="font-semibold text-secondary">[Founder Credential / Title]</span>.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-black/5 bg-muted p-5">
              <p className="font-heading text-sm font-bold text-primary">Our Mission</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                Empower every brand we work with to build a profitable, sustainable ecommerce presence.
              </p>
            </div>
            <div className="rounded-2xl border border-black/5 bg-muted p-5">
              <p className="font-heading text-sm font-bold text-primary">Our Vision</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                To be the most trusted ecommerce growth partner for brands across India and beyond.
              </p>
            </div>
          </div>

          <Button asChild variant="outline" size="lg" className="mt-9 rounded-full border-secondary/20">
            <Link href="/about">
              More About Us
              <ArrowRight />
            </Link>
          </Button>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative rounded-4xl bg-gradient-dark p-10">
            <div className="bg-grid-pattern absolute inset-0 rounded-4xl opacity-[0.07]" />
            <p className="relative mb-6 text-xs font-semibold tracking-wide text-brand-300 uppercase">
              Our Core Values
            </p>
            <div className="relative grid grid-cols-2 gap-4">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-primary/40"
                >
                  <value.icon className="size-6 text-primary" />
                  <span className="text-sm font-semibold text-white">{value.title}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
