import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { coreServices } from "@/lib/constants/services"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { ServiceCard } from "@/components/cards/service-card"
import { Button } from "@/components/ui/button"

export function ServicesGrid() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="What We Do"
            align="left"
            className="mx-0 text-left"
            title="Full-Stack Ecommerce Services Under One Roof"
            description="From account launch to advertising, creative and automation — everything your brand needs to win online."
          />
          <Button asChild variant="outline" size="lg" className="hidden shrink-0 rounded-full sm:inline-flex">
            <Link href="/services">
              View All Services
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreServices.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:hidden">
          <Button asChild variant="outline" size="lg" className="rounded-full">
            <Link href="/services">
              View All Services
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
