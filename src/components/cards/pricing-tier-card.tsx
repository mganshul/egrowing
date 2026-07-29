import Link from "next/link"
import { Check, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import type { PricingFeatureRow } from "@/lib/constants/pricing"

interface PricingTierCardProps {
  tierName: string
  price: number
  features: PricingFeatureRow[]
  tierIndex: number
  highlighted?: boolean
}

export function PricingTierCard({ tierName, price, features, tierIndex, highlighted = false }: PricingTierCardProps) {
  return (
    <div
      className={cn(
        "flex h-full flex-col rounded-3xl border p-7",
        highlighted
          ? "border-primary bg-white shadow-soft-lg ring-2 ring-primary/20"
          : "border-black/5 bg-white shadow-soft"
      )}
    >
      {highlighted && (
        <span className="mb-4 inline-flex w-fit items-center rounded-full bg-gradient-brand px-3 py-1 text-xs font-semibold text-white">
          Most Popular
        </span>
      )}
      <h3 className="font-heading text-lg font-bold text-secondary">{tierName}</h3>
      <p className="mt-2">
        <span className="font-heading text-3xl font-bold text-secondary">₹{price.toLocaleString("en-IN")}</span>
        <span className="text-sm text-ink-500">/month</span>
      </p>

      <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-6">
        {features.map((feature) => {
          const value = feature.values[tierIndex]
          return (
            <li key={feature.label} className="flex items-start gap-2.5 text-sm">
              {typeof value === "boolean" ? (
                value ? (
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                ) : (
                  <X className="mt-0.5 size-4 shrink-0 text-ink-300" />
                )
              ) : (
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
              )}
              <span className={cn(typeof value === "boolean" && !value ? "text-ink-300" : "text-ink-600")}>
                {feature.label}
                {typeof value !== "boolean" && (
                  <span className="ml-1 font-semibold text-secondary">— {value}</span>
                )}
              </span>
            </li>
          )
        })}
      </ul>

      <Button
        asChild
        variant={highlighted ? "gradient" : "outline"}
        size="lg"
        className={cn("mt-7 w-full rounded-full", !highlighted && "border-secondary/20")}
      >
        <Link href="/book-consultation">Get Started</Link>
      </Button>
    </div>
  )
}
