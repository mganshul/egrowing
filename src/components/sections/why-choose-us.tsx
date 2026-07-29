import { whyChooseUs } from "@/lib/constants/why-choose-us"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { GradientBlob } from "@/components/shared/gradient-blob"
import { FeatureCard } from "@/components/cards/feature-card"

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-gradient-dark py-20 sm:py-28">
      <div className="bg-grid-pattern absolute inset-0 opacity-[0.06]" />
      <GradientBlob className="top-0 right-1/4 size-96 opacity-10" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Why E-Growing"
          title="Why Brands Choose Us Over Any Other Agency"
          description="A dedicated growth partner built around transparency, speed and measurable results."
          light
        />
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, index) => (
            <FeatureCard
              key={item.title}
              title={item.title}
              description={item.description}
              icon={item.icon}
              index={index}
              light
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
