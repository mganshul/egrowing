import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { ServiceSummary } from "@/types"
import { Reveal } from "@/components/shared/reveal"

interface ServiceCardProps {
  service: ServiceSummary
  index: number
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = service.icon
  const number = String(index + 1).padStart(2, "0")

  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <Link
        href={`/services/${service.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft-lg"
      >
        <span className="absolute top-6 right-7 font-heading text-4xl font-bold text-ink-100 transition-colors group-hover:text-brand-100">
          {number}
        </span>
        <div className="flex size-14 items-center justify-center rounded-2xl bg-accent text-primary transition-colors duration-300 group-hover:bg-gradient-brand group-hover:text-white group-hover:shadow-glow-brand">
          <Icon className="size-7" strokeWidth={2} />
        </div>
        <h3 className="mt-6 font-heading text-lg font-bold text-secondary">{service.title}</h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-500">{service.description}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          Learn More
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </Link>
    </Reveal>
  )
}
