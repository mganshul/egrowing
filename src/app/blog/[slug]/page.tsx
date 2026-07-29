import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Calendar, Clock, User } from "lucide-react"
import { blogPosts } from "@/lib/constants/blog-posts"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { GradientBlob } from "@/components/shared/gradient-blob"
import { BlogCard, categoryKeywords } from "@/components/cards/blog-card"
import { CtaBanner } from "@/components/sections/cta-banner"
import { placeholderImage } from "@/lib/placeholder-image"
import { shimmerDataUrl } from "@/lib/shimmer"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) notFound()

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-dark pt-36 pb-20 sm:pt-40 sm:pb-24">
        <Image
          src={placeholderImage(
            (categoryKeywords[post.category] ?? { keywords: "business,office", lock: 1 }).keywords,
            1600,
            900,
            (categoryKeywords[post.category] ?? { keywords: "business,office", lock: 1 }).lock
          )}
          alt=""
          fill
          priority
          placeholder="blur"
          blurDataURL={shimmerDataUrl(1600, 900)}
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1621] via-[#0f1621]/85 to-[#0f1621]/60" />
        <div className="bg-grid-pattern absolute inset-0 opacity-[0.06]" />
        <GradientBlob className="-top-24 -right-24 size-96" />
        <Container className="relative max-w-3xl">
          <Reveal>
            <Link
              href="/blog"
              className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white"
            >
              <ArrowLeft className="size-4" />
              Back to Blog
            </Link>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-300 uppercase">
              {post.category}
            </span>
            <h1 className="text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/60">
              <span className="flex items-center gap-1.5">
                <User className="size-4" />
                {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="size-4" />
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-IN", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" />
                {post.readTime}
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <Reveal className="prose-legal">
            {post.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </Reveal>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-muted py-20 sm:py-24">
          <Container>
            <h2 className="text-center font-heading text-2xl font-bold text-secondary sm:text-3xl">
              More Articles
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((relatedPost, index) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} index={index} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <CtaBanner />
    </>
  )
}
