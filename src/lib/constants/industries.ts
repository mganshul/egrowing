import {
  Shirt,
  Sparkles,
  Cpu,
  Sofa,
  Utensils,
  Baby,
  Dumbbell,
  Gem,
  BookOpen,
  PawPrint,
} from "lucide-react"
import type { IndustryItem } from "@/types"

export const industries: IndustryItem[] = [
  {
    title: "Fashion & Apparel",
    description: "Size-run catalogs, seasonal drops and marketplace-specific styling content.",
    icon: Shirt,
  },
  {
    title: "Beauty & Personal Care",
    description: "Compliance-ready listings and influencer-friendly creative for beauty brands.",
    icon: Sparkles,
  },
  {
    title: "Electronics & Accessories",
    description: "Technical spec sheets, warranty content and high-trust A+ pages.",
    icon: Cpu,
  },
  {
    title: "Home & Kitchen",
    description: "Lifestyle photography and bundling strategies that lift average order value.",
    icon: Sofa,
  },
  {
    title: "Food & FMCG",
    description: "Regulatory-compliant listings and subscribe-and-save style repeat purchase plays.",
    icon: Utensils,
  },
  {
    title: "Baby & Kids",
    description: "Trust-building content and safety certifications front and center.",
    icon: Baby,
  },
  {
    title: "Health & Fitness",
    description: "Performance-driven PPC for a category that lives and dies by reviews.",
    icon: Dumbbell,
  },
  {
    title: "Jewellery & Accessories",
    description: "Premium creative and brand store design for considered, high-AOV purchases.",
    icon: Gem,
  },
  {
    title: "Books, Toys & Stationery",
    description: "Catalog-scale listing management for high-SKU-count sellers.",
    icon: BookOpen,
  },
  {
    title: "Pet Care",
    description: "Category expansion and subscription-style repeat-order optimization.",
    icon: PawPrint,
  },
]
