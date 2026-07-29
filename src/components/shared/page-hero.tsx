import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"
import { Container } from "@/components/shared/container"
import { GradientBlob } from "@/components/shared/gradient-blob"
import { Reveal } from "@/components/shared/reveal"
import { placeholderImage } from "@/lib/placeholder-image"
import { shimmerDataUrl } from "@/lib/shimmer"

interface PageHeroProps {
  eyebrow?: string
  title: string
  description?: string
  crumb: string
  image?: { keywords: string; lock: number }
}

export function PageHero({ eyebrow, title, description, crumb, image }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-dark pt-36 pb-20 sm:pt-40 sm:pb-24">
      {image && (
        <Image
          src={placeholderImage(image.keywords, 1600, 900, image.lock)}
          alt=""
          fill
          priority
          placeholder="blur"
          blurDataURL={shimmerDataUrl(1600, 900)}
          className="object-cover opacity-25"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f1621] via-[#0f1621]/85 to-[#0f1621]/60" />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.06]" />
      <GradientBlob className="-top-24 -right-24 size-96" />
      <GradientBlob className="-bottom-32 -left-24 size-80 opacity-10" />
      <Container className="relative">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-white/60">
            <Link href="/" className="flex items-center gap-1.5 hover:text-white">
              <Home className="size-3.5" />
              Home
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="text-white">{crumb}</span>
          </nav>
          {eyebrow && (
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-300 uppercase">
              <span className="size-1.5 rounded-full bg-primary" />
              {eyebrow}
            </span>
          )}
          <h1 className="max-w-3xl text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{description}</p>
          )}
        </Reveal>
      </Container>
    </section>
  )
}
