import {
  Users,
  LineChart,
  FileBarChart,
  Wallet,
  Store,
  Target,
  Headset,
  Zap,
} from "lucide-react"
import type { WhyChooseUsItem } from "@/types"

export const whyChooseUs: WhyChooseUsItem[] = [
  {
    title: "Dedicated Experts",
    description: "A named account manager and category specialist assigned to your brand from day one.",
    icon: Users,
  },
  {
    title: "Data Driven Strategy",
    description: "Every decision is backed by marketplace analytics, not guesswork.",
    icon: LineChart,
  },
  {
    title: "Transparent Reporting",
    description: "Real-time dashboards and weekly reports — no black-box agency reporting.",
    icon: FileBarChart,
  },
  {
    title: "Affordable Pricing",
    description: "Flexible, performance-linked pricing built for startups through enterprise brands.",
    icon: Wallet,
  },
  {
    title: "Multi Marketplace Experience",
    description: "Proven playbooks across 10+ marketplaces and platforms, not just one channel.",
    icon: Store,
  },
  {
    title: "Business Growth Focus",
    description: "We optimize for sustainable revenue and margin, not vanity metrics.",
    icon: Target,
  },
  {
    title: "24/7 Support",
    description: "Round-the-clock support for account health issues and time-sensitive escalations.",
    icon: Headset,
  },
  {
    title: "Fast Turnaround",
    description: "Rapid execution on listings, approvals and campaign changes when speed matters most.",
    icon: Zap,
  },
]
