import type { Metadata } from "next"
import { HomeHero } from "@/components/sections/home-hero"
import { Marketplaces } from "@/components/sections/marketplaces"
import { AboutPreview } from "@/components/sections/about-preview"
import { ServicesGrid } from "@/components/sections/services-grid"
import { WhyChooseUs } from "@/components/sections/why-choose-us"
import { ProcessTimeline } from "@/components/sections/process-timeline"
import { StatsCounter } from "@/components/sections/stats-counter"
import { Testimonials } from "@/components/sections/testimonials"
import { Faq } from "@/components/sections/faq"
import { BlogPreview } from "@/components/sections/blog-preview"
import { CtaBanner } from "@/components/sections/cta-banner"

export const metadata: Metadata = {
  title: "Empowering Brands to Grow Online",
  description:
    "E-Growing Solutions helps brands launch, manage, advertise and scale across Amazon, Flipkart, Meesho, Shopify and other leading marketplaces.",
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Marketplaces />
      <AboutPreview />
      <ServicesGrid />
      <WhyChooseUs />
      <ProcessTimeline />
      <StatsCounter />
      <Testimonials />
      <Faq />
      <BlogPreview />
      <CtaBanner />
    </>
  )
}
