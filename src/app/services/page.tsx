import type { Metadata } from "next"
import { CheckCircle2 } from "lucide-react"
import { PageHero } from "@/components/shared/page-hero"
import { Container } from "@/components/shared/container"
import { Reveal, RevealGroup } from "@/components/shared/reveal"
import { IconBadge } from "@/components/shared/icon-badge"
import { ServiceCard } from "@/components/cards/service-card"
import { CtaBanner } from "@/components/sections/cta-banner"
import { coreServices, megaMenuColumns, serviceCategories } from "@/lib/constants/services"
import { Rocket, LayoutGrid, Megaphone, Camera } from "lucide-react"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Marketplace account setup, marketplace management, marketing & technology and creative services for ecommerce brands.",
  alternates: { canonical: "/services" },
}

const categoryIcons = {
  "marketplace-services": Rocket,
  "marketplace-management": LayoutGrid,
  "marketing-technology": Megaphone,
  "creative-services": Camera,
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Full-Stack Ecommerce Services Under One Roof"
        description="From account launch to advertising, creative and automation — everything your brand needs to win across marketplaces."
        crumb="Services"
      />

      {serviceCategories.map((category, categoryIndex) => {
        const column = megaMenuColumns.find((c) => c.title === category.title)
        const highlightedServices = coreServices.filter((s) => s.category === category.id)
        const Icon = categoryIcons[category.id as keyof typeof categoryIcons]

        return (
          <section
            key={category.id}
            id={category.id}
            className={`scroll-mt-24 py-20 sm:py-24 ${categoryIndex % 2 === 1 ? "bg-muted" : ""}`}
          >
            <Container>
              <Reveal className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <IconBadge icon={Icon} size="lg" />
                <div>
                  <h2 className="font-heading text-2xl font-bold text-secondary sm:text-3xl">
                    {category.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-500">
                    {category.description}
                  </p>
                </div>
              </Reveal>

              {highlightedServices.length > 0 && (
                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {highlightedServices.map((service, index) => (
                    <ServiceCard key={service.slug} service={service} index={index} />
                  ))}
                </div>
              )}

              {column && (
                <RevealGroup className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {column.items.map((item) => (
                    <Reveal
                      key={item.label}
                      className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white px-5 py-4 shadow-soft"
                    >
                      <CheckCircle2 className="size-5 shrink-0 text-primary" />
                      <span className="text-sm font-medium text-secondary">{item.label}</span>
                    </Reveal>
                  ))}
                </RevealGroup>
              )}
            </Container>
          </section>
        )
      })}

      <CtaBanner />
    </>
  )
}
