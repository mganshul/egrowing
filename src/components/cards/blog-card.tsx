import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Calendar } from "lucide-react"
import type { BlogPost } from "@/types"
import { Reveal } from "@/components/shared/reveal"
import { placeholderImage } from "@/lib/placeholder-image"
import { shimmerDataUrl } from "@/lib/shimmer"

export const categoryKeywords: Record<string, { keywords: string; lock: number }> = {
  Advertising: { keywords: "linechart,graph", lock: 4 },
  "Marketplace Services": { keywords: "warehouse,logistics", lock: 7 },
  "Marketplace Management": { keywords: "office,team", lock: 2 },
  "Website Development": { keywords: "typing,laptop", lock: 8 },
  "Creative Services": { keywords: "productphotography,studio", lock: 120 },
}

export function BlogCard({ post, index = 0 }: { post: BlogPost; index?: number }) {
  const image = categoryKeywords[post.category] ?? { keywords: "business,office", lock: 1 }

  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <Link
        href={`/blog/${post.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-lg"
      >
        <div className="relative h-44 overflow-hidden">
          <Image
            src={placeholderImage(image.keywords, 640, 360, image.lock)}
            alt=""
            fill
            placeholder="blur"
            blurDataURL={shimmerDataUrl(640, 360)}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
            {post.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-1.5 text-xs text-ink-500">
            <Calendar className="size-3.5" />
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}
            </time>
            <span>&middot;</span>
            <span>{post.readTime}</span>
          </div>
          <h3 className="mt-3 flex-1 font-heading text-lg leading-snug font-bold text-secondary transition-colors group-hover:text-primary">
            {post.title}
          </h3>
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ink-500">{post.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
            Read More
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}
