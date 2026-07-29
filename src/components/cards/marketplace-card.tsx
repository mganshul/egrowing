import Image from "next/image"
import type { MarketplaceLogo } from "@/lib/constants/marketplaces"
import { Reveal } from "@/components/shared/reveal"

export function MarketplaceCard({ marketplace, index = 0 }: { marketplace: MarketplaceLogo; index?: number }) {
  return (
    <Reveal delay={(index % 6) * 0.05}>
      <div className="group flex flex-col items-center gap-4 rounded-2xl border border-black/5 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
        <div className="flex h-11 w-full items-center justify-center">
          {marketplace.logo ? (
            <Image
              src={marketplace.logo}
              alt={`${marketplace.name} logo`}
              width={120}
              height={44}
              className="max-h-11 w-auto object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
            />
          ) : (
            <span className="text-xl font-bold tracking-tight text-ink-400 transition-colors duration-300 group-hover:text-secondary">
              {marketplace.mark}
            </span>
          )}
        </div>
        <span className="text-sm font-semibold text-secondary">{marketplace.name}</span>
      </div>
    </Reveal>
  )
}
