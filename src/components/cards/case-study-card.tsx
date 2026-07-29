import type { CaseStudy } from "@/types"
import { Reveal } from "@/components/shared/reveal"

export function CaseStudyCard({ caseStudy, index = 0 }: { caseStudy: CaseStudy; index?: number }) {
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <div className="flex h-full flex-col rounded-3xl border border-black/5 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
        <span className="inline-flex w-fit items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          {caseStudy.industry}
        </span>
        <h3 className="mt-4 font-heading text-lg font-bold text-secondary">{caseStudy.client}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{caseStudy.summary}</p>
        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-border pt-5">
          {caseStudy.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="font-heading text-lg font-bold text-primary">{metric.value}</p>
              <p className="mt-0.5 text-[0.7rem] leading-snug text-ink-500">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
