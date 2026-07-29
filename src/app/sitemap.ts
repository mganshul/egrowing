import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/constants/site"
import { blogPosts } from "@/lib/constants/blog-posts"
import { coreServices } from "@/lib/constants/services"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/pricing",
    "/industries",
    "/success-stories",
    "/blog",
    "/careers",
    "/contact",
    "/book-consultation",
    "/privacy-policy",
    "/terms-conditions",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }))

  const blogRoutes = blogPosts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  const serviceRoutes = coreServices.map((service) => ({
    url: `${siteConfig.url}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...blogRoutes, ...serviceRoutes]
}
