import type { Metadata } from "next"
import { HomeHero } from "@/components/sections/home-hero"
import { Marketplaces } from "@/components/sections/marketplaces"
import { AboutPreview } from "@/components/sections/about-preview"
import { StatsCounter } from "@/components/sections/stats-counter"
import { ServicesGrid } from "@/components/sections/services-grid"
import { PlatformCategories } from "@/components/sections/platform-categories"
import { WhyChooseUs } from "@/components/sections/why-choose-us"
import { ProcessTimeline } from "@/components/sections/process-timeline"
import { Testimonials } from "@/components/sections/testimonials"
import { Faq } from "@/components/sections/faq"
import { BlogPreview } from "@/components/sections/blog-preview"
import { HomeConsultation } from "@/components/sections/home-consultation"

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
      <StatsCounter />
      <ServicesGrid />
      <PlatformCategories />
      <WhyChooseUs />
      <ProcessTimeline />
      <Testimonials />
      <Faq />
      <BlogPreview />
      <HomeConsultation />
    </>
  )
}
