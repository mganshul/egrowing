import type { Metadata } from "next"
import Image from "next/image"
import { Compass, Handshake, ShieldCheck, Sparkles, Target, Users } from "lucide-react"
import { PageHero } from "@/components/shared/page-hero"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/shared/reveal"
import { FeatureCard } from "@/components/cards/feature-card"
import { CtaBanner } from "@/components/sections/cta-banner"
import { placeholderImage } from "@/lib/placeholder-image"
import { shimmerDataUrl } from "@/lib/shimmer"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "E-Growing Solutions is a strategic ecommerce growth partner helping brands launch, manage and scale across every major marketplace.",
  alternates: { canonical: "/about" },
}

const coreValues = [
  {
    title: "Client-First",
    description: "Every strategy is built around your brand's goals, not a one-size-fits-all playbook.",
    icon: Handshake,
  },
  {
    title: "Data Driven",
    description: "Decisions are backed by marketplace analytics and performance data, always.",
    icon: Target,
  },
  {
    title: "Innovation",
    description: "We stay ahead of marketplace algorithm and policy changes so you don't have to.",
    icon: Sparkles,
  },
  {
    title: "Integrity",
    description: "Transparent reporting and honest advice, even when it's not what you want to hear.",
    icon: Compass,
  },
  {
    title: "Accountability",
    description: "We measure ourselves by your revenue growth, not just deliverables completed.",
    icon: ShieldCheck,
  },
  {
    title: "Partnership",
    description: "We operate as an extension of your team, not an outsourced vendor.",
    icon: Users,
  },
]

const leadership = [
  { name: "Aarav Mehta", role: "Founder & CEO", keywords: "man,suit", lock: 9 },
  { name: "Priya Iyer", role: "Co-Founder & COO", keywords: "manager,office", lock: 111 },
  { name: "Rohan Desai", role: "Head of Marketplace Strategy", keywords: "coding,developer", lock: 7 },
  { name: "Kavya Reddy", role: "Head of Performance Marketing", keywords: "businesswoman,portrait", lock: 7 },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About E-Growing Solutions"
        title="A Strategic Ecommerce Growth Partner, Not Just a Service Vendor"
        description="We help startups, SMEs, D2C brands and enterprises launch, manage, optimize and scale their online business across multiple marketplaces."
        crumb="About"
      />

      <section className="py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          <Reveal>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-accent px-4 py-1.5 text-xs font-semibold tracking-wide text-accent-foreground uppercase">
              <span className="size-1.5 rounded-full bg-primary" />
              Our Story
            </span>
            <h2 className="text-3xl leading-tight font-bold tracking-tight text-secondary sm:text-4xl">
              Built by Operators Who Understand Marketplaces From the Inside
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-500">
              <p>
                E-Growing Solutions was founded on a simple observation: brands were losing revenue not
                because of bad products, but because of fragmented, inconsistent marketplace management.
                Listings went stale, ad spend was wasted on broad campaigns, and account health issues
                went unnoticed until they became emergencies.
              </p>
              <p>
                We built E-Growing to close that gap — combining marketplace operations, advertising,
                creative and technology under one dedicated team, so brands could focus on building great
                products while we handled growth.
              </p>
              <p>
                Today we manage 500+ brand accounts across 10+ marketplaces and platforms, and we measure
                our own success purely by the revenue growth we deliver for our clients.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-1 gap-5">
            <div className="rounded-3xl border border-black/5 bg-muted p-8">
              <p className="font-heading text-base font-bold text-primary">Our Mission</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                To empower every brand we work with to build a profitable, sustainable ecommerce presence
                through expert marketplace management, advertising and technology.
              </p>
            </div>
            <div className="rounded-3xl border border-black/5 bg-muted p-8">
              <p className="font-heading text-base font-bold text-primary">Our Vision</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                To be the most trusted ecommerce growth partner for brands across India and beyond,
                known for transparency, results and genuine partnership.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-muted py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="What Drives Us"
            title="Our Core Values"
            description="The principles that shape every client engagement, every day."
          />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, index) => (
              <FeatureCard
                key={value.title}
                title={value.title}
                description={value.description}
                icon={value.icon}
                index={index}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Leadership"
            title="The Team Behind the Growth"
            description="A leadership team with deep marketplace, advertising and technology expertise."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((person, index) => (
              <Reveal key={person.name} delay={index * 0.08}>
                <div className="rounded-3xl border border-black/5 bg-white p-7 text-center shadow-soft">
                  <div className="relative mx-auto size-20 overflow-hidden rounded-full shadow-glow-brand">
                    <Image
                      src={placeholderImage(person.keywords, 200, 200, person.lock)}
                      alt={person.name}
                      fill
                      placeholder="blur"
                      blurDataURL={shimmerDataUrl(200, 200)}
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-4 font-heading text-base font-bold text-secondary">{person.name}</p>
                  <p className="mt-1 text-sm text-ink-500">{person.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  )
}
