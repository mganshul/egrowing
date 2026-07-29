export const siteConfig = {
  name: "E-Growing Solutions",
  shortName: "E-Growing",
  tagline: "Empowering Brands to Grow Online.",
  description:
    "E-Growing Solutions is a full-service ecommerce consulting and marketplace management company helping brands launch, manage, advertise and scale across Amazon, Flipkart, Meesho, Shopify and beyond.",
  url: "https://www.egrowing.in",
  email: "help@egrowing.in",
  supportEmail: "help@egrowing.in",
  phone: "+91 82997 92722",
  phoneHref: "+918299792722",
  whatsapp: "+91 82997 92722",
  whatsappHref: "https://wa.me/918299792722",
  address: {
    line1: "14th Floor, Prestige Tech Tower",
    line2: "Outer Ring Road, Bellandur",
    city: "Bengaluru",
    state: "Karnataka",
    zip: "560103",
    country: "India",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/egrowingsolutions",
    instagram: "https://www.instagram.com/egrowingsolutions",
    twitter: "https://twitter.com/egrowingsoln",
    facebook: "https://www.facebook.com/egrowingsolutions",
    youtube: "https://www.youtube.com/@egrowingsolutions",
  },
} as const

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Industries", href: "/industries" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const

export const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Success Stories", href: "/success-stories" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Marketplace Account Setup", href: "/services#marketplace-services" },
    { label: "Marketplace Management", href: "/services#marketplace-management" },
    { label: "Marketing & Technology", href: "/services#marketing-technology" },
    { label: "Creative Services", href: "/services#creative-services" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-conditions" },
  ],
} as const
