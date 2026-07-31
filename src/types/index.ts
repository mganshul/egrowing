import type { IconType } from "react-icons"
import type { LucideIcon } from "lucide-react"

export type AnyIcon = LucideIcon | IconType

export interface NavLink {
  label: string
  href: string
}

export interface MegaMenuItem {
  label: string
  href: string
}

export interface MegaMenuColumn {
  title: string
  items: MegaMenuItem[]
}

export interface ServiceSummary {
  slug: string
  title: string
  description: string
  icon: LucideIcon
  category: string
}

export interface MarketplaceItem {
  name: string
  icon: AnyIcon
  color: string
}

export interface TestimonialItem {
  name: string
  role: string
  company: string
  quote: string
  rating: number
  initials: string
}

export interface StatItem {
  value: number
  suffix: string
  prefix?: string
  label: string
  description: string
  icon: LucideIcon
}

export interface FaqItem {
  question: string
  answer: string
}

export interface ProcessStepItem {
  step: string
  title: string
  description: string
  icon: LucideIcon
}

export interface WhyChooseUsItem {
  title: string
  description: string
  icon: LucideIcon
}

export interface IndustryItem {
  title: string
  description: string
  icon: LucideIcon
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  readTime: string
  content: string[]
}

export interface JobOpening {
  title: string
  department: string
  location: string
  type: string
  description: string
}

export interface CaseStudy {
  slug: string
  client: string
  industry: string
  summary: string
  metrics: { label: string; value: string }[]
}
