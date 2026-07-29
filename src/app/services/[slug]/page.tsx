import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { CheckCircle2 } from "lucide-react"
import { coreServices } from "@/lib/constants/services"
import { serviceDetails } from "@/lib/constants/service-details"
import { placeholderImage } from "@/lib/placeholder-image"
import { shimmerDataUrl } from "@/lib/shimmer"
import { PageHero } from "@/components/shared/page-hero"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal, RevealGroup } from "@/components/shared/reveal"
import { IconBadge } from "@/components/shared/icon-badge"
import { ServiceCard } from "@/components/cards/service-card"
import { CtaBanner } from "@/components/sections/cta-banner"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface ServicePageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return coreServices.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = coreServices.find((s) => s.slug === slug)
  const detail = serviceDetails[slug]
  if (!service || !detail) return {}

  return {
    title: service.title,
    description: detail.tagline,
    alternates: { canonical: `/services/${service.slug}` },
  }
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = coreServices.find((s) => s.slug === slug)
  const detail = serviceDetails[slug]

  if (!service || !detail) notFound()

  const related = coreServices.filter((s) => s.slug !== service.slug).slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow="Services"
        title={service.title}
        description={detail.tagline}
        crumb={service.title}
        image={detail.heroImage}
      />

      <section className="py-20 sm:py-24">
        <Container className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2">
          <Reveal>
            <IconBadge icon={service.icon} size="lg" />
            <h2 className="mt-6 font-heading text-2xl font-bold text-secondary sm:text-3xl">
              Overview
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-500">
              {detail.overview.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 inline-flex flex-col rounded-2xl border border-black/5 bg-accent px-6 py-5">
              <span className="font-heading text-2xl font-bold text-primary">{detail.stat.value}</span>
              <span className="mt-1 text-sm text-accent-foreground">{detail.stat.label}</span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative overflow-hidden rounded-4xl shadow-soft-lg">
            <Image
              src={placeholderImage(detail.gallery[0].keywords, 900, 700, detail.gallery[0].lock)}
              alt={`${service.title} — E-Growing Solutions`}
              width={900}
              height={700}
              placeholder="blur"
              blurDataURL={shimmerDataUrl(900, 700)}
              className="aspect-4/3 w-full object-cover"
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-muted py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Why It Matters"
            title="Key Benefits"
            description="What this service actually changes for your marketplace performance."
          />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {detail.benefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={(index % 4) * 0.07} className="h-full">
                <div className="h-full rounded-3xl border border-black/5 bg-white p-6 shadow-soft">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-brand text-sm font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 font-heading text-base font-bold text-secondary">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{benefit.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <Reveal className="order-2 overflow-hidden rounded-4xl shadow-soft-lg lg:order-1">
            <Image
              src={placeholderImage(detail.gallery[1].keywords, 900, 700, detail.gallery[1].lock)}
              alt={`${service.title} deliverables — E-Growing Solutions`}
              width={900}
              height={700}
              placeholder="blur"
              blurDataURL={shimmerDataUrl(900, 700)}
              className="aspect-4/3 w-full object-cover"
            />
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-accent px-4 py-1.5 text-xs font-semibold tracking-wide text-accent-foreground uppercase">
              <span className="size-1.5 rounded-full bg-primary" />
              What&apos;s Included
            </span>
            <h2 className="text-2xl leading-tight font-bold tracking-tight text-secondary sm:text-3xl">
              Everything Covered Under {service.title}
            </h2>
            <RevealGroup className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {detail.includes.map((item) => (
                <Reveal key={item} className="flex items-center gap-3 rounded-xl border border-black/5 bg-muted px-4 py-3">
                  <CheckCircle2 className="size-5 shrink-0 text-primary" />
                  <span className="text-sm font-medium text-secondary">{item}</span>
                </Reveal>
              ))}
            </RevealGroup>
          </Reveal>
        </Container>
      </section>

      <section className="bg-muted py-20 sm:py-24">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Common Questions" />
          <Reveal className="mt-12">
            <Accordion type="single" collapsible className="flex flex-col gap-3">
              {detail.faqs.map((faq) => (
                <AccordionItem
                  key={faq.question}
                  value={faq.question}
                  className="rounded-2xl border border-black/5 bg-white px-6 shadow-soft"
                >
                  <AccordionTrigger className="py-5 text-base font-semibold text-secondary hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-ink-500">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-20 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow="Explore More"
              title="Related Services"
              description="Often paired with this service for a fuller growth engagement."
            />
            <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((relatedService, index) => (
                <ServiceCard key={relatedService.slug} service={relatedService} index={index} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBanner />
    </>
  )
}
