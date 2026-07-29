import type { Metadata } from "next"
import { PageHero } from "@/components/shared/page-hero"
import { Container } from "@/components/shared/container"
import { BlogList } from "@/components/sections/blog-list"
import { CtaBanner } from "@/components/sections/cta-banner"

export const metadata: Metadata = {
  title: "Blog",
  description: "Ecommerce and marketplace growth playbooks, tactics and insights from the E-Growing team.",
  alternates: { canonical: "/blog" },
}

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Playbooks & Insights for Ecommerce Growth"
        description="Tactics and lessons from the team managing 500+ marketplace accounts across every major platform."
        crumb="Blog"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <BlogList />
        </Container>
      </section>

      <CtaBanner />
    </>
  )
}
