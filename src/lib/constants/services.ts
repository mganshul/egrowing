import {
  Rocket,
  Workflow,
  Megaphone,
  Camera,
  ListChecks,
  LayoutGrid,
  Code2,
  TrendingUp,
  Briefcase,
} from "lucide-react"
import type { MegaMenuColumn, ServiceSummary } from "@/types"

export const megaMenuColumns: MegaMenuColumn[] = [
  {
    title: "E-Commerce Consulting",
    items: [
      { label: "Account Launch & Setup", href: "/services#ecommerce-consulting" },
      { label: "Marketplace Registration & Approvals", href: "/services#ecommerce-consulting" },
      { label: "Account Reinstatement", href: "/services#ecommerce-consulting" },
      { label: "Daily Account Management", href: "/services#ecommerce-consulting" },
      { label: "Buy Box Optimization", href: "/services#ecommerce-consulting" },
      { label: "Pricing Strategy", href: "/services#ecommerce-consulting" },
      { label: "Sales Reporting", href: "/services#ecommerce-consulting" },
      { label: "Business Consulting", href: "/services#ecommerce-consulting" },
    ],
  },
  {
    title: "Technology & Automation",
    items: [
      { label: "Website Development", href: "/services#technology-automation" },
      { label: "Shopify & WooCommerce", href: "/services#technology-automation" },
      { label: "Custom MIS Dashboards", href: "/services#technology-automation" },
      { label: "WhatsApp Automation", href: "/services#technology-automation" },
      { label: "AI Automations", href: "/services#technology-automation" },
      { label: "API Integration", href: "/services#technology-automation" },
      { label: "Audit & Accounting", href: "/services#technology-automation" },
      { label: "Review Tracker", href: "/services#technology-automation" },
    ],
  },
  {
    title: "Marketing & Growth",
    items: [
      { label: "Advertising & PPC", href: "/services#marketing-growth" },
      { label: "Google Ads", href: "/services#marketing-growth" },
      { label: "SEO Services", href: "/services#marketing-growth" },
      { label: "Listing & Cataloging", href: "/services#marketing-growth" },
      { label: "Social Media Marketing", href: "/services#marketing-growth" },
      { label: "Digital Marketing", href: "/services#marketing-growth" },
    ],
  },
  {
    title: "Creative Services",
    items: [
      { label: "Product Photography", href: "/services#creative-services" },
      { label: "Product Videos", href: "/services#creative-services" },
      { label: "Infographics", href: "/services#creative-services" },
      { label: "Brand Store Design", href: "/services#creative-services" },
      { label: "Graphic Design", href: "/services#creative-services" },
      { label: "Social Media Creatives", href: "/services#creative-services" },
    ],
  },
]

export const coreServices: ServiceSummary[] = [
  {
    slug: "marketplace-account-setup",
    title: "Marketplace Account Setup",
    description:
      "End-to-end seller registration, brand registry and category approvals so you launch on the right marketplaces without delays.",
    icon: Rocket,
    category: "ecommerce-consulting",
  },
  {
    slug: "marketplace-management",
    title: "Marketplace Management",
    description:
      "Daily operations, inventory, orders and performance monitoring handled by dedicated account managers.",
    icon: LayoutGrid,
    category: "ecommerce-consulting",
  },
  {
    slug: "business-consulting",
    title: "Business Consulting",
    description:
      "Strategic roadmaps for marketplace expansion, pricing and category growth backed by real seller data.",
    icon: Briefcase,
    category: "ecommerce-consulting",
  },
  {
    slug: "website-development",
    title: "Website Development",
    description:
      "High-converting Shopify and WooCommerce storefronts built for speed, scale and seamless checkout.",
    icon: Code2,
    category: "technology-automation",
  },
  {
    slug: "automation-solutions",
    title: "Automation Solutions",
    description:
      "Custom MIS dashboards, AI automations and API integrations that cut manual work across catalog, pricing and fulfilment.",
    icon: Workflow,
    category: "technology-automation",
  },
  {
    slug: "product-listing",
    title: "Product Listing",
    description:
      "SEO-rich titles, bullet points and A+ content that convert browsers into buyers and improve organic ranking.",
    icon: ListChecks,
    category: "marketing-growth",
  },
  {
    slug: "advertising-ppc",
    title: "Advertising & PPC",
    description:
      "Data-driven Amazon PPC, Flipkart Ads and sponsored campaigns engineered to lower ACOS and scale revenue.",
    icon: Megaphone,
    category: "marketing-growth",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    description:
      "SEO, performance marketing and social strategy that build demand beyond the marketplace itself.",
    icon: TrendingUp,
    category: "marketing-growth",
  },
  {
    slug: "creative-studio",
    title: "Creative Studio",
    description:
      "Product photography, videos, infographics and brand store design that make your listings unmistakably premium.",
    icon: Camera,
    category: "creative-services",
  },
]

export const serviceCategories = [
  {
    id: "ecommerce-consulting",
    title: "E-Commerce Consulting",
    description: "Account launch, growth strategy and daily operations for your marketplace storefronts.",
  },
  {
    id: "technology-automation",
    title: "Technology & Automation",
    description: "Storefronts, dashboards and automations that cut manual work and keep data in sync.",
  },
  {
    id: "marketing-growth",
    title: "Marketing & Growth",
    description: "Advertising, content and SEO that convert browsers into buyers and build demand.",
  },
  {
    id: "creative-services",
    title: "Creative Services",
    description: "Visual content that builds trust and lifts conversion at every touchpoint.",
  },
] as const
