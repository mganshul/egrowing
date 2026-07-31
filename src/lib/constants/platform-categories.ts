import { Megaphone, MessageCircle, ShoppingBag, Store } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export interface PlatformCategory {
  title: string
  icon: LucideIcon
  platforms: string[]
}

export const platformCategories: PlatformCategory[] = [
  {
    title: "Marketplaces",
    icon: ShoppingBag,
    platforms: ["Amazon", "Flipkart","Zepto","Meesho", "Myntra","Nykaa","Blinkit"],
  },
  {
    title: "Webstores",
    icon: Store,
    platforms: ["Shopify","Magento", "Wix", "WooCommerce",  "Salesforce"],
  },
  {
    title: "Advertising",
    icon: Megaphone,
    platforms: ["Amazon PPC", "Flipkart Ads", "Meesho Ads", "Meta Ads", "Google Ads"],
  },
  {
    title: "Communication & Automation",
    icon: MessageCircle,
    platforms: ["WhatsApp Automation", "API Integration","Klaviyo","Email Automation"],
  },
]
