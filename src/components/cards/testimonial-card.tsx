import { Star, Quote } from "lucide-react"
import type { TestimonialItem } from "@/types"

export function TestimonialCard({ testimonial }: { testimonial: TestimonialItem }) {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-black/5 bg-white p-8 shadow-soft">
      <Quote className="size-8 text-brand-200" fill="currentColor" />
      <div className="mt-4 flex gap-0.5">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="size-4 fill-primary text-primary" />
        ))}
      </div>
      <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink-600">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
        <span className="flex size-11 items-center justify-center rounded-full bg-gradient-brand text-sm font-bold text-white">
          {testimonial.initials}
        </span>
        <div>
          <p className="text-sm font-semibold text-secondary">{testimonial.name}</p>
          <p className="text-xs text-ink-500">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  )
}
