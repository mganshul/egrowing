"use client"

import { useMemo, useState } from "react"
import { blogPosts } from "@/lib/constants/blog-posts"
import { BlogCard } from "@/components/cards/blog-card"
import { cn } from "@/lib/utils"

export function BlogList() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(blogPosts.map((post) => post.category)))],
    []
  )
  const [active, setActive] = useState("All")

  const filtered =
    active === "All" ? blogPosts : blogPosts.filter((post) => post.category === active)

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active === category
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-white text-ink-600 hover:border-primary/40 hover:text-secondary"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post, index) => (
          <BlogCard key={post.slug} post={post} index={index} />
        ))}
      </div>
    </div>
  )
}
