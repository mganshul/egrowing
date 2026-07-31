import { platformCategories } from "@/lib/constants/platform-categories"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal } from "@/components/shared/reveal"

export function PlatformCategories() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Platform Synergy"
          title="Platforms We Integrate & Manage"
          description="From marketplaces to storefronts to advertising and automation — one team across every channel."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {platformCategories.map((category, index) => (
            <Reveal key={category.title} delay={index * 0.08}>
              <div className="flex h-full flex-col rounded-3xl border border-black/5 bg-white p-7 shadow-soft">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-accent">
                  <category.icon className="size-6 text-primary" />
                </div>
                <p className="mt-5 font-heading text-sm font-bold text-secondary">{category.title}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-full border border-border px-3 py-1 text-xs font-medium text-ink-600"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
