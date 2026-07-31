export interface PricingFeatureRow {
  label: string
  values: (string | boolean)[]
}

export interface PricingPlanGroup {
  id: string
  marketplace: string
  mark: string
  markClassName: string
  logo?: string
  tierNames: string[]
  tierPrices: number[]
  features: PricingFeatureRow[]
}

const sharedTierNames = ["Lite", "Standard"]
const sharedTierPrices = [2499, 3999]
const sharedFeatures: PricingFeatureRow[] = [
  { label: "Product Listing & Enhancement", values: ["Upto 200", "Upto 350"] },
  { label: "Ads Management", values: ["Upto 3 Ads (PLA)", "Upto 5 Ads (PLA)"] },
  { label: "Ads Creation & Optimization", values: [true, true] },
  { label: "Safety Claim / SFP", values: ["Upto 20", "Upto 35"] },
  { label: "Infringement Handling", values: ["Upto 20", "Upto 35"] },
  { label: "Promotions", values: ["Upto 4", "Upto 16"] },
  { label: "Report Frequency", values: ["Monthly", "Fortnightly"] },
  { label: "Business Report", values: [true, true] },
  { label: "Return Report", values: [false, true] },
  { label: "Payment Report", values: [false, true] },
  { label: "Other Reports", values: [false, true] },
  { label: "Product Suggestion", values: [false, true] },
  { label: "Brand Gating", values: [false, true] },
]

function sharedPlan(
  id: string,
  marketplace: string,
  mark: string,
  markClassName: string,
  logo?: string
): PricingPlanGroup {
  return {
    id,
    marketplace,
    mark,
    markClassName,
    logo,
    tierNames: sharedTierNames,
    tierPrices: sharedTierPrices,
    features: sharedFeatures,
  }
}

export const marketplacePricing: PricingPlanGroup[] = [
  {
    id: "amazon",
    marketplace: "Amazon",
    mark: "a",
    markClassName: "bg-[#0F1621] text-[#FF9900]",
    logo: "/logos/amazon.svg",
    tierNames: ["Lite", "Standard", "Premium"],
    tierPrices: [2999, 4999, 7999],
    features: [
      { label: "Product Listing", values: ["Upto 200", "Upto 250", "Upto 500"] },
      { label: "Buyer Messages", values: ["Upto 20", "Upto 100", "Unlimited"] },
      { label: "A-Z Claim Management", values: ["Upto 5", "Upto 20", "Unlimited"] },
      { label: "Negative Feedback Handling", values: ["Upto 5", "Upto 10", "Unlimited"] },
      { label: "FBA Registration", values: [true, true, true] },
      { label: "Safety Claims", values: ["Upto 20", "Upto 50", "Unlimited"] },
      { label: "Case Log Management", values: [true, true, true] },
      { label: "Sponsored Ad Management", values: ["Lite", true, true] },
      { label: "Notification Management", values: [false, true, true] },
      { label: "Report Analysis", values: [false, true, true] },
      { label: "Category Approval", values: [false, true, true] },
      { label: "Positive Feedback", values: [false, true, true] },
      { label: "Infringement Filing", values: [false, false, true] },
      { label: "Brand Registry", values: [false, false, true] },
      { label: "Product Recommendation", values: [false, false, true] },
      { label: "Pricing Recommendation", values: [false, false, true] },
      { label: "Seller Flex Enrolment", values: [false, false, true] },
      { label: "Prime Tag Enrolment (SFP)", values: [false, false, true] },
    ],
  },
  sharedPlan("flipkart", "Flipkart", "F", "bg-[#2874F0] text-white", "/logos/flipkart.svg"),
  sharedPlan("myntra", "Myntra", "My", "bg-[#FF3F6C] text-white", "/logos/myntra.svg"),
  sharedPlan("meesho", "Meesho", "M", "bg-[#9F2089] text-white", "/logos/meesho.png"),
  sharedPlan("nykaa", "Nykaa", "N", "bg-[#FC2779] text-white", "/logos/nykaa.svg"),
  sharedPlan("ajio", "Ajio", "AJ", "bg-[#2C2C2C] text-white"),
  sharedPlan("zepto", "Zepto", "Z", "bg-[#8021EF] text-white"),
  sharedPlan("blinkit", "Blinkit", "B", "bg-[#F8CB46] text-[#0C3D2E]"),
]

export interface OneTimeService {
  label: string
  price: string
}

export interface OneTimeServiceGroup {
  title: string
  services: OneTimeService[]
}

export const oneTimeServiceGroups: OneTimeServiceGroup[] = [
  {
    title: "Account Setup & Enrollment",
    services: [
      { label: "Account Creation (Myntra, Nykaa, Purplle, Ajio)", price: "₹5,000" },
      { label: "Seller Flex Enrollment", price: "₹7,000" },
      { label: "Prime Tag Enrollment", price: "₹4,000" },
      { label: "FBA Registration", price: "₹1,500" },
      { label: "Flipkart Assured Tag", price: "₹3,000" },
    ],
  },
  {
    title: "Listing & Content",
    services: [
      { label: "A+ Listing", price: "₹200 / SKU" },
      { label: "Normal Product Listing", price: "₹20 / SKU" },
    ],
  },
  {
    title: "Reviews & Ratings",
    services: [
      { label: "Google Review", price: "₹70 / each" },
      { label: "Ecommerce Review & Feedback", price: "₹80 / each" },
      { label: "Ecommerce Paid Review & Feedback", price: "₹100 / each" },
    ],
  },
  {
    title: "Brand & Compliance",
    services: [
      { label: "Brand Approval", price: "₹1,000" },
      { label: "Brand Registry", price: "₹2,500" },
      { label: "Trademark Registration", price: "₹6,500 – ₹12,000" },
      { label: "FSSAI Registration", price: "₹7,000" },
      { label: "GST Registration", price: "₹1,500" },
    ],
  },
]

export interface TrademarkFeatureRow {
  label: string
  standard: string | boolean
  guaranteed: string | boolean
}

export const trademarkFeatures: TrademarkFeatureRow[] = [
  { label: "Brand Name Research", standard: false, guaranteed: true },
  { label: "Logo Design", standard: false, guaranteed: true },
  { label: "Guaranteed TM Filing", standard: false, guaranteed: true },
  { label: "TM Status Updates", standard: "Upto 2 times", guaranteed: "Regular" },
  { label: "Time of Delivery", standard: "Upto 7 days", guaranteed: "Upto 3 days" },
]

export const trademarkPricing = {
  standard: 6999,
  guaranteed: 11999,
}
