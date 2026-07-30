import type { Metadata } from "next"
import Image from "next/image"
import { Check, X } from "lucide-react"
import { PageHero } from "@/components/shared/page-hero"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { Reveal, RevealGroup } from "@/components/shared/reveal"
import { CtaBanner } from "@/components/sections/cta-banner"
import { PricingTierCard } from "@/components/cards/pricing-tier-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import {
  marketplacePricing,
  oneTimeServiceGroups,
  trademarkFeatures,
  trademarkPricing,
} from "@/lib/constants/pricing"

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for marketplace account management across Amazon, Flipkart, Myntra, Meesho and more, plus one-time services and trademark registration.",
  alternates: { canonical: "/pricing" },
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Transparent Pricing for Every Stage of Growth"
        description="Straightforward monthly plans for marketplace account management, plus one-time services for launch, compliance and brand protection."
        crumb="Pricing"
      />

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Account Management"
            title="Marketplace Account Management Plans"
            description="Pick a marketplace to see plan details. Every plan includes a dedicated account manager."
          />

          <Reveal className="mt-14">
            <Tabs defaultValue={marketplacePricing[0].id} className="items-center">
              <div className="w-full overflow-x-auto pb-2">
                <TabsList variant="line" className="mx-auto w-max gap-1 border-b border-border">
                  {marketplacePricing.map((plan) => (
                    <TabsTrigger
                      key={plan.id}
                      value={plan.id}
                      className="flex items-center gap-2 px-3 py-2.5 text-sm data-active:after:bg-primary"
                    >
                      {plan.logo ? (
                        <span className="flex h-6 w-8 shrink-0 items-center justify-center">
                          <Image
                            src={plan.logo}
                            alt={`${plan.marketplace} logo`}
                            width={64}
                            height={24}
                            className="max-h-6 w-auto object-contain"
                          />
                        </span>
                      ) : (
                        <span
                          className={cn(
                            "flex size-6 shrink-0 items-center justify-center rounded-md text-[0.65rem] font-bold",
                            plan.markClassName
                          )}
                        >
                          {plan.mark}
                        </span>
                      )}
                      {plan.marketplace}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {marketplacePricing.map((plan) => (
                <TabsContent key={plan.id} value={plan.id} className="mt-10 w-full">
                  <div
                    className={cn(
                      "grid grid-cols-1 gap-6",
                      plan.tierNames.length === 3 ? "lg:grid-cols-3" : "sm:grid-cols-2 lg:mx-auto lg:max-w-2xl"
                    )}
                  >
                    {plan.tierNames.map((tierName, index) => (
                      <PricingTierCard
                        key={tierName}
                        tierName={tierName}
                        price={plan.tierPrices[index]}
                        features={plan.features}
                        tierIndex={index}
                        highlighted={index === plan.tierNames.length - 1}
                      />
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </Reveal>
        </Container>
      </section>

      <section className="bg-muted py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="One-Time Services"
            title="Launch, Listing & Compliance Services"
            description="Flat-fee services billed once — no subscription required."
          />

          <RevealGroup className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {oneTimeServiceGroups.map((group) => (
              <Reveal key={group.title} className="rounded-3xl border border-black/5 bg-white p-7 shadow-soft">
                <h3 className="font-heading text-base font-bold text-secondary">{group.title}</h3>
                <ul className="mt-5 divide-y divide-border">
                  {group.services.map((service) => (
                    <li key={service.label} className="flex items-center justify-between gap-4 py-3 text-sm">
                      <span className="text-ink-600">{service.label}</span>
                      <span className="shrink-0 font-semibold text-secondary">{service.price}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Brand Protection"
            title="Trademark Certification"
            description="Register and protect your brand name with our standard or guaranteed filing service."
          />

          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-3xl border border-black/5 bg-white p-7 shadow-soft">
                <h3 className="font-heading text-lg font-bold text-secondary">Standard</h3>
                <p className="mt-2 font-heading text-3xl font-bold text-secondary">
                  ₹{trademarkPricing.standard.toLocaleString("en-IN")}
                </p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-6 text-sm">
                  {trademarkFeatures.map((feature) => (
                    <li key={feature.label} className="flex items-start gap-2.5">
                      {typeof feature.standard === "boolean" ? (
                        feature.standard ? (
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        ) : (
                          <X className="mt-0.5 size-4 shrink-0 text-ink-300" />
                        )
                      ) : (
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      )}
                      <span className="text-ink-600">
                        {feature.label}
                        {typeof feature.standard !== "boolean" && (
                          <span className="ml-1 font-semibold text-secondary">— {feature.standard}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col rounded-3xl border border-primary bg-white p-7 shadow-soft-lg ring-2 ring-primary/20">
                <span className="mb-4 inline-flex w-fit items-center rounded-full bg-gradient-brand px-3 py-1 text-xs font-semibold text-white">
                  Recommended
                </span>
                <h3 className="font-heading text-lg font-bold text-secondary">Guaranteed</h3>
                <p className="mt-2 font-heading text-3xl font-bold text-secondary">
                  ₹{trademarkPricing.guaranteed.toLocaleString("en-IN")}
                </p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-6 text-sm">
                  {trademarkFeatures.map((feature) => (
                    <li key={feature.label} className="flex items-start gap-2.5">
                      {typeof feature.guaranteed === "boolean" ? (
                        feature.guaranteed ? (
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        ) : (
                          <X className="mt-0.5 size-4 shrink-0 text-ink-300" />
                        )
                      ) : (
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      )}
                      <span className="text-ink-600">
                        {feature.label}
                        {typeof feature.guaranteed !== "boolean" && (
                          <span className="ml-1 font-semibold text-secondary">— {feature.guaranteed}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Need a Custom Plan?"
        description="Running a large catalog or multiple marketplaces at once? We'll build a custom quote around your exact needs."
      />
    </>
  )
}
