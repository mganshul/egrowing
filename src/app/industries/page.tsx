import type { Metadata } from "next"
import { PageHero } from "@/components/shared/page-hero"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { FeatureCard } from "@/components/cards/feature-card"
import { CtaBanner } from "@/components/sections/cta-banner"
import { industries } from "@/lib/constants/industries"

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "From fashion and beauty to electronics and FMCG — E-Growing Solutions brings category-specific marketplace expertise to every industry we serve.",
  alternates: { canonical: "/industries" },
}

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Category Expertise Across Every Major Vertical"
        description="Every category has its own buyer behavior, compliance requirements and creative expectations. We bring playbooks built specifically for yours."
        crumb="Industries"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Who We Work With"
            title="Industries We Serve"
            description="Deep category experience across the verticals that drive the majority of marketplace GMV."
          />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <FeatureCard
                key={industry.title}
                title={industry.title}
                description={industry.description}
                icon={industry.icon}
                index={index}
              />
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Don't See Your Category?"
        description="We work across virtually every product category. Tell us about your brand and we'll build a tailored plan."
      />
    </>
  )
}
