import { marketplaces } from "@/lib/constants/marketplaces"
import { Container } from "@/components/shared/container"
import { SectionHeading } from "@/components/shared/section-heading"
import { MarketplaceCard } from "@/components/cards/marketplace-card"

export function Marketplaces() {
  return (
    <section className="bg-muted py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Multi-Marketplace"
          title="Supported Marketplaces & Platforms"
          description="We manage listings, advertising and operations across every major marketplace and storefront platform."
        />
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {marketplaces.map((marketplace, index) => (
            <MarketplaceCard key={marketplace.name} marketplace={marketplace} index={index} />
          ))}
        </div>
      </Container>
    </section>
  )
}
