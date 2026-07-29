import type { Metadata } from "next"
import { PageHero } from "@/components/shared/page-hero"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/shared/reveal"
import { CaseStudyCard } from "@/components/cards/case-study-card"
import { Testimonials } from "@/components/sections/testimonials"
import { CtaBanner } from "@/components/sections/cta-banner"
import { caseStudies } from "@/lib/constants/case-studies"

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Real results from real brands we've helped launch, manage and scale across Amazon, Flipkart, Meesho, Shopify and more.",
  alternates: { canonical: "/success-stories" },
}

export default function SuccessStoriesPage() {
  const [featured, ...rest] = caseStudies

  return (
    <>
      <PageHero
        eyebrow="Success Stories"
        title="Real Brands. Real Growth. Real Numbers."
        description="A look at how we've helped brands across categories launch, turn around and scale their marketplace presence."
        crumb="Success Stories"
      />

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-10 rounded-4xl bg-gradient-dark p-10 lg:grid-cols-2 lg:p-14">
              <div>
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-300 uppercase">
                  Featured Case Study
                </span>
                <p className="text-sm font-semibold text-primary">{featured.industry}</p>
                <h2 className="mt-2 font-heading text-3xl font-bold text-white sm:text-4xl">
                  {featured.client}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-white/70">{featured.summary}</p>
              </div>
              <div className="grid grid-cols-3 gap-4 self-center">
                {featured.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center"
                  >
                    <p className="font-heading text-2xl font-bold text-white sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-snug text-white/60">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-muted py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="More Wins"
            title="Case Studies Across Categories"
            description="A snapshot of the outcomes we've delivered for brands across industries."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((caseStudy, index) => (
              <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <Testimonials />
      <CtaBanner />
    </>
  )
}
