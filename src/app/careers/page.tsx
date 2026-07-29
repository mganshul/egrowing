import type { Metadata } from "next"
import { ArrowRight, GraduationCap, Rocket, Sparkles, Users } from "lucide-react"
import { PageHero } from "@/components/shared/page-hero"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/shared/reveal"
import { FeatureCard } from "@/components/cards/feature-card"
import { Button } from "@/components/ui/button"
import { jobOpenings } from "@/lib/constants/jobs"
import { siteConfig } from "@/lib/constants/site"

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the E-Growing Solutions team and help brands launch, manage and scale across ecommerce marketplaces.",
  alternates: { canonical: "/careers" },
}

const culture = [
  {
    title: "Real Ownership",
    description: "You'll own outcomes for real client accounts from week one, not shadow senior staff.",
    icon: Rocket,
  },
  {
    title: "Fast Learning Curve",
    description: "Work across marketplaces, ad platforms and tools most agencies specialize in only one of.",
    icon: GraduationCap,
  },
  {
    title: "Collaborative Team",
    description: "Small, senior pods rather than siloed departments — you'll always know who to ask.",
    icon: Users,
  },
  {
    title: "Growth-Minded Culture",
    description: "We invest in certifications, tools and training as marketplaces evolve.",
    icon: Sparkles,
  },
]

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build Your Career Around Ecommerce Growth"
        description="We're a fast-growing team of marketplace, advertising, creative and technology specialists. Come build with us."
        crumb="Careers"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Life at E-Growing"
            title="Why Team Members Choose to Stay"
            description="A culture built around ownership, speed and continuous learning."
          />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {culture.map((item, index) => (
              <FeatureCard
                key={item.title}
                title={item.title}
                description={item.description}
                icon={item.icon}
                index={index}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-muted py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Open Positions"
            title="Current Openings"
            description="Don't see a fit? Send us your resume anyway — we're always looking for great people."
          />
          <div className="mt-14 flex flex-col gap-4">
            {jobOpenings.map((job, index) => (
              <Reveal key={job.title} delay={(index % 4) * 0.06}>
                <div className="flex flex-col gap-4 rounded-2xl border border-black/5 bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-heading text-base font-bold text-secondary">{job.title}</h3>
                      <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                        {job.department}
                      </span>
                    </div>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-500">{job.description}</p>
                    <p className="mt-2 text-xs font-medium text-ink-500">
                      {job.location} &middot; {job.type}
                    </p>
                  </div>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="shrink-0 rounded-full border-secondary/20"
                  >
                    <a
                      href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                        `Application: ${job.title}`
                      )}`}
                    >
                      Apply Now
                      <ArrowRight />
                    </a>
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
