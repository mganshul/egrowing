import { Award, Globe2, ShieldCheck, Users } from "lucide-react"
import type { StatItem } from "@/types"

export const stats: StatItem[] = [
  {
    value: 500,
    suffix: "+",
    label: "Brands Managed",
    description: "Across categories, stages and marketplaces.",
    icon: Users,
  },
  {
    value: 5000,
    suffix: "+",
    prefix: "₹",
    label: "Businesses Worldwide",
    description: "Empowering brand reach across global channels.",
    icon: Globe2,
  },
  {
    value: 98,
    suffix: "%",
    label: "Client Satisfaction",
    description: "Measured across ongoing account management engagements.",
    icon: ShieldCheck,
  },
  {
    value: 10,
    suffix: "+",
    label: "Marketplaces",
    description: "Launched, managed and scaled end-to-end.",
    icon: Award,
  },
]
