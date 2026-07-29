import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { blogPosts } from "@/lib/constants/blog-posts"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { BlogCard } from "@/components/cards/blog-card"
import { Button } from "@/components/ui/button"

export function BlogPreview() {
  const featured = blogPosts.slice(0, 3)

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Insights"
            align="left"
            className="mx-0 text-left"
            title="Latest From Our Blog"
            description="Playbooks and tactics from the team managing 500+ marketplace accounts."
          />
          <Button asChild variant="outline" size="lg" className="hidden shrink-0 rounded-full sm:inline-flex">
            <Link href="/blog">
              View All Articles
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} />
          ))}
        </div>
      </Container>
    </section>
  )
}
