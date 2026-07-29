import {
  Rocket,
  LayoutGrid,
  ListChecks,
  Megaphone,
  Camera,
  Code2,
  TrendingUp,
  Briefcase,
  Workflow,
} from "lucide-react"
import type { MegaMenuColumn, ServiceSummary } from "@/types"

export const megaMenuColumns: MegaMenuColumn[] = [
  {
    title: "Marketplace Services",
    items: [
      { label: "Account Launch & Setup", href: "/services#marketplace-services" },
      { label: "Amazon Seller Registration", href: "/services#marketplace-services" },
      { label: "Flipkart Registration", href: "/services#marketplace-services" },
      { label: "Meesho Registration", href: "/services#marketplace-services" },
      { label: "Brand Registry", href: "/services#marketplace-services" },
      { label: "Category Approval", href: "/services#marketplace-services" },
      { label: "Account Reinstatement", href: "/services#marketplace-services" },
    ],
  },
  {
    title: "Marketplace Management",
    items: [
      { label: "Daily Operations", href: "/services#marketplace-management" },
      { label: "Inventory Management", href: "/services#marketplace-management" },
      { label: "Order Management", href: "/services#marketplace-management" },
      { label: "Performance Monitoring", href: "/services#marketplace-management" },
      { label: "Buy Box Optimization", href: "/services#marketplace-management" },
      { label: "Pricing Strategy", href: "/services#marketplace-management" },
      { label: "Sales Reporting", href: "/services#marketplace-management" },
    ],
  },
  {
    title: "Marketing & Technology",
    items: [
      { label: "Amazon PPC", href: "/services#marketing-technology" },
      { label: "Flipkart Ads", href: "/services#marketing-technology" },
      { label: "SEO", href: "/services#marketing-technology" },
      { label: "Shopify Development", href: "/services#marketing-technology" },
      { label: "WooCommerce Development", href: "/services#marketing-technology" },
      { label: "Automation", href: "/services#marketing-technology" },
      { label: "API Integration", href: "/services#marketing-technology" },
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
    category: "marketplace-services",
  },
  {
    slug: "marketplace-management",
    title: "Marketplace Management",
    description:
      "Daily operations, inventory, orders and performance monitoring handled by dedicated account managers.",
    icon: LayoutGrid,
    category: "marketplace-management",
  },
  {
    slug: "product-listing",
    title: "Product Listing",
    description:
      "SEO-rich titles, bullet points and A+ content that convert browsers into buyers and improve organic ranking.",
    icon: ListChecks,
    category: "marketplace-management",
  },
  {
    slug: "advertising-ppc",
    title: "Advertising & PPC",
    description:
      "Data-driven Amazon PPC, Flipkart Ads and sponsored campaigns engineered to lower ACOS and scale revenue.",
    icon: Megaphone,
    category: "marketing-technology",
  },
  {
    slug: "creative-studio",
    title: "Creative Studio",
    description:
      "Product photography, videos, infographics and brand store design that make your listings unmistakably premium.",
    icon: Camera,
    category: "creative-services",
  },
  {
    slug: "website-development",
    title: "Website Development",
    description:
      "High-converting Shopify and WooCommerce storefronts built for speed, scale and seamless checkout.",
    icon: Code2,
    category: "marketing-technology",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    description:
      "SEO, performance marketing and social strategy that build demand beyond the marketplace itself.",
    icon: TrendingUp,
    category: "marketing-technology",
  },
  {
    slug: "business-consulting",
    title: "Business Consulting",
    description:
      "Strategic roadmaps for marketplace expansion, pricing and category growth backed by real seller data.",
    icon: Briefcase,
    category: "marketplace-services",
  },
  {
    slug: "automation-solutions",
    title: "Automation Solutions",
    description:
      "API integrations and workflow automation that cut manual work across catalog, pricing and fulfilment.",
    icon: Workflow,
    category: "marketing-technology",
  },
]

export const serviceCategories = [
  {
    id: "marketplace-services",
    title: "Marketplace Services",
    description: "Everything you need to get selling — registrations, approvals and brand protection.",
  },
  {
    id: "marketplace-management",
    title: "Marketplace Management",
    description: "Hands-on daily management that keeps your storefronts healthy and growing.",
  },
  {
    id: "marketing-technology",
    title: "Marketing & Technology",
    description: "Advertising, SEO and engineering that compound your growth over time.",
  },
  {
    id: "creative-services",
    title: "Creative Services",
    description: "Visual content that builds trust and lifts conversion at every touchpoint.",
  },
] as const
