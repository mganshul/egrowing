import type { LucideIcon } from "lucide-react"
import { Reveal } from "@/components/shared/reveal"
import { IconBadge } from "@/components/shared/icon-badge"

interface FeatureCardProps {
  title: string
  description: string
  icon: LucideIcon
  index?: number
  light?: boolean
}

export function FeatureCard({ title, description, icon, index = 0, light = false }: FeatureCardProps) {
  return (
    <Reveal delay={(index % 4) * 0.07} className="h-full">
      <div
        className={
          light
            ? "group h-full rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors duration-300 hover:border-primary/40 hover:bg-white/10"
            : "group h-full rounded-3xl border border-black/5 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg"
        }
      >
        <IconBadge icon={icon} size="sm" className="transition-transform duration-300 group-hover:scale-110" />
        <h3 className={`mt-5 font-heading text-base font-bold ${light ? "text-white" : "text-secondary"}`}>
          {title}
        </h3>
        <p className={`mt-2 text-sm leading-relaxed ${light ? "text-white/60" : "text-ink-500"}`}>
          {description}
        </p>
      </div>
    </Reveal>
  )
}
