"use client"

import { testimonials } from "@/lib/constants/testimonials"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { TestimonialCard } from "@/components/cards/testimonial-card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Client Success"
          title="Brands That Grew With Us"
          description="Real results from real ecommerce brands across categories and marketplaces."
        />

        <div className="relative mt-14">
          <Carousel opts={{ align: "start", loop: true }} className="mx-auto max-w-6xl">
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.name} className="sm:basis-1/2 lg:basis-1/3">
                  <TestimonialCard testimonial={testimonial} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-8 flex justify-center gap-3">
              <CarouselPrevious className="static translate-x-0 translate-y-0" />
              <CarouselNext className="static translate-x-0 translate-y-0" />
            </div>
          </Carousel>
        </div>
      </Container>
    </section>
  )
}
