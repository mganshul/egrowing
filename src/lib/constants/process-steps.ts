import {
  MessageCircle,
  SearchCheck,
  ClipboardList,
  PlayCircle,
  Gauge,
  TrendingUp,
} from "lucide-react"
import type { ProcessStepItem } from "@/types"

export const processSteps: ProcessStepItem[] = [
  {
    step: "01",
    title: "Consultation",
    description: "We understand your brand, products and goals in a free strategy call.",
    icon: MessageCircle,
  },
  {
    step: "02",
    title: "Business Analysis",
    description: "Deep audit of your category, competitors and current marketplace performance.",
    icon: SearchCheck,
  },
  {
    step: "03",
    title: "Planning",
    description: "A tailored roadmap covering listings, advertising, pricing and operations.",
    icon: ClipboardList,
  },
  {
    step: "04",
    title: "Execution",
    description: "Our specialists implement the plan across every marketplace you sell on.",
    icon: PlayCircle,
  },
  {
    step: "05",
    title: "Optimization",
    description: "Continuous testing on pricing, ads and content to lift conversion and ACOS.",
    icon: Gauge,
  },
  {
    step: "06",
    title: "Growth",
    description: "Scale into new categories, marketplaces and geographies with confidence.",
    icon: TrendingUp,
  },
]
