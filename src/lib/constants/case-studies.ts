import type { CaseStudy } from "@/types"

export const caseStudies: CaseStudy[] = [
  {
    slug: "vaana-organics",
    client: "Vaana Organics",
    industry: "Beauty & Personal Care",
    summary:
      "Scaled a home-grown skincare brand from a single Amazon listing to a category top-10 seller across 3 marketplaces in 14 months.",
    metrics: [
      { label: "Revenue Growth", value: "4.2x" },
      { label: "ACOS Reduction", value: "-38%" },
      { label: "Marketplaces", value: "3" },
    ],
  },
  {
    slug: "fabrik-home",
    client: "Fabrik Home",
    industry: "Home & Kitchen",
    summary:
      "Rebuilt catalog structure and Buy Box strategy for a home decor brand losing share to lower-priced competitors.",
    metrics: [
      { label: "Buy Box Share", value: "+61%" },
      { label: "Monthly Orders", value: "3.1x" },
      { label: "Return Rate", value: "-19%" },
    ],
  },
  {
    slug: "lumen-skincare",
    client: "Lumen Skincare",
    industry: "Beauty & Personal Care",
    summary:
      "Launched a D2C Shopify store alongside marketplace expansion into Flipkart and Nykaa within a single quarter.",
    metrics: [
      { label: "New Channels", value: "3" },
      { label: "D2C Revenue Share", value: "27%" },
      { label: "Time to Launch", value: "11 weeks" },
    ],
  },
  {
    slug: "northbound-gear",
    client: "Northbound Gear",
    industry: "Sports & Outdoors",
    summary:
      "Turned around an underperforming Amazon account with account health issues and stagnant ad spend efficiency.",
    metrics: [
      { label: "Account Health", value: "Restored" },
      { label: "ROAS", value: "+2.4x" },
      { label: "Catalog Live Rate", value: "99%" },
    ],
  },
]
