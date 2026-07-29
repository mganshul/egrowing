export interface CuratedImage {
  keywords: string
  lock: number
}

export interface ServiceDetail {
  tagline: string
  heroImage: CuratedImage
  overview: string[]
  benefits: { title: string; description: string }[]
  includes: string[]
  gallery: [CuratedImage, CuratedImage]
  stat: { value: string; label: string }
  faqs: { question: string; answer: string }[]
}

export const serviceDetails: Record<string, ServiceDetail> = {
  "marketplace-account-setup": {
    tagline: "Launch on the right marketplaces, the right way, the first time.",
    heroImage: { keywords: "warehouse,logistics", lock: 7 },
    overview: [
      "Getting a marketplace account approved sounds simple until documentation gets rejected, category approval stalls, or a Brand Registry application bounces back for the third time. We handle the entire launch process end-to-end — registration, category unlocks, brand protection and compliance — so your first listing goes live without unnecessary delays.",
      "Every marketplace has its own quirks: Amazon's Brand Registry requirements differ from Flipkart's, and Meesho's seller onboarding is nothing like Myntra's partner criteria. Our team has run this process hundreds of times across every major Indian and global marketplace, so we know exactly what reviewers are checking for.",
    ],
    benefits: [
      { title: "Faster Approvals", description: "Applications prepared correctly the first time, avoiding weeks of back-and-forth with marketplace support." },
      { title: "Brand Protection", description: "Brand Registry and trademark alignment done right, unlocking A+ Content and counterfeit protection." },
      { title: "Category Unlocks", description: "Restricted category approvals handled for gated products that need special documentation." },
      { title: "Zero Guesswork", description: "A dedicated launch specialist manages every step, so you always know exactly where your application stands." },
    ],
    includes: [
      "Seller account registration & KYC",
      "Amazon Brand Registry enrollment",
      "Flipkart & Meesho seller onboarding",
      "Restricted category approval",
      "Trademark-to-listing alignment",
      "Account reinstatement for suspended sellers",
      "Tax & compliance documentation review",
      "Launch timeline & milestone tracking",
    ],
    gallery: [
      { keywords: "package,delivery", lock: 111 },
      { keywords: "office,documents", lock: 111 },
    ],
    stat: { value: "7-14 Days", label: "Average account launch turnaround" },
    faqs: [
      {
        question: "How long does marketplace account approval usually take?",
        answer: "Most seller registrations and category approvals complete within 7-14 business days, depending on the marketplace and category requirements.",
      },
      {
        question: "Can you help if our account was suspended or deactivated?",
        answer: "Yes — account reinstatement is one of our core services. We diagnose the root cause, prepare the appeal, and work directly with marketplace policy teams.",
      },
      {
        question: "Do we need a registered trademark for Brand Registry?",
        answer: "Yes, an active (not just filed) trademark is required. We'll review your documentation before submission to avoid a rejection.",
      },
    ],
  },
  "marketplace-management": {
    tagline: "Daily operations handled by a dedicated account management team.",
    heroImage: { keywords: "office,team", lock: 2 },
    overview: [
      "Marketplace accounts don't run themselves. Inventory goes out of sync, orders need fulfillment tracking, pricing needs constant monitoring against competitors, and account health metrics can quietly slip if no one's watching. We run daily operations across every marketplace you sell on, so nothing falls through the cracks.",
      "Your dedicated account manager tracks performance metrics, resolves order and inventory issues before they escalate, and gives you a weekly view of exactly how your account is performing — no surprises, no scrambling.",
    ],
    benefits: [
      { title: "Always-On Operations", description: "Daily monitoring of inventory, orders and account health so issues get caught before they cost you sales." },
      { title: "Buy Box Optimization", description: "Active pricing and fulfillment strategy to win and hold the Buy Box against competitors." },
      { title: "Clear Reporting", description: "Weekly performance dashboards and calls with your dedicated account manager." },
      { title: "Proactive Escalation", description: "Account health issues flagged and resolved before they trigger suspensions or listing suppressions." },
    ],
    includes: [
      "Daily order & inventory management",
      "Buy Box & pricing monitoring",
      "Account health tracking",
      "Returns & customer query management",
      "Sales & performance reporting",
      "Competitor price benchmarking",
      "Stranded inventory resolution",
      "Weekly account review calls",
    ],
    gallery: [
      { keywords: "warehouse,shelves", lock: 7 },
      { keywords: "linechart,graph", lock: 4 },
    ],
    stat: { value: "99%", label: "Average catalog live-rate across managed accounts" },
    faqs: [
      {
        question: "Will we have a single point of contact?",
        answer: "Yes — every client is assigned a dedicated account manager who owns your account across all marketplaces you sell on.",
      },
      {
        question: "How do you handle inventory going out of stock?",
        answer: "We monitor stock levels daily and flag low-inventory SKUs early, coordinating with your team to avoid stockouts that hurt ranking.",
      },
      {
        question: "Can you manage accounts we've already launched ourselves?",
        answer: "Absolutely — a large share of our engagements start with taking over an existing, underperforming account.",
      },
    ],
  },
  "product-listing": {
    tagline: "Listings engineered to rank, convert and build trust.",
    heroImage: { keywords: "productphotography,studio", lock: 120 },
    overview: [
      "A listing is your storefront, salesperson and search-ranking asset all in one. We write SEO-rich titles and bullet points, build A+ Content that actually explains why your product is worth buying, and structure your catalog so it scales cleanly as you add SKUs.",
      "Every listing is built around how shoppers actually search and compare on marketplaces — not generic copywriting. That means keyword research, competitor benchmarking, and content that answers the exact questions a buyer has before they add to cart.",
    ],
    benefits: [
      { title: "Search-Optimized Copy", description: "Titles and bullet points built around real marketplace search behavior, not guesswork." },
      { title: "A+ / Brand Content", description: "Rich content modules that visually explain your product's value and build buyer trust." },
      { title: "Scalable Cataloging", description: "Structured templates so large catalogs stay consistent as you add new SKUs." },
      { title: "Conversion-Focused", description: "Every listing element — from bullets to images — mapped to a specific buyer objection." },
    ],
    includes: [
      "Keyword research & search-term optimization",
      "SEO title & bullet point writing",
      "A+ Content / Enhanced Brand Content",
      "Product description copywriting",
      "Backend search term optimization",
      "Bulk catalog upload & management",
      "Variation & parent-child listing setup",
      "Competitor listing audits",
    ],
    gallery: [
      { keywords: "product,studio", lock: 120 },
      { keywords: "artdirection,design", lock: 6 },
    ],
    stat: { value: "22%", label: "Median conversion lift from professional listing content" },
    faqs: [
      {
        question: "Do you handle bulk catalog uploads for large SKU counts?",
        answer: "Yes, we manage bulk listing uploads and templated cataloging for sellers with hundreds or thousands of SKUs.",
      },
      {
        question: "Can you optimize listings we already have live?",
        answer: "Yes — we regularly run listing audits and optimize existing content for ranking and conversion, not just new launches.",
      },
      {
        question: "Do you write content differently for each marketplace?",
        answer: "Yes. Amazon, Flipkart and Meesho each reward different content structures and shopper behavior, so we adapt copy and formatting per platform.",
      },
    ],
  },
  "advertising-ppc": {
    tagline: "Data-driven advertising that lowers ACOS and scales revenue.",
    heroImage: { keywords: "linechart,graph", lock: 4 },
    overview: [
      "Ad spend without a disciplined structure just burns budget. We build campaign architectures — separated by match type, SKU velocity and funnel stage — so every rupee of ad spend is working toward a specific, measurable goal, not just visibility.",
      "Our media buyers review campaigns weekly, not monthly, adjusting bids, negatives and budgets in response to real performance data. The result is advertising that scales with your catalog instead of becoming a fixed cost that erodes margin.",
    ],
    benefits: [
      { title: "Lower ACOS", description: "Disciplined campaign structure and negative-keyword hygiene that cuts wasted spend." },
      { title: "Full-Funnel Strategy", description: "Sponsored Products, Brands and Display working together, not competing for the same clicks." },
      { title: "Weekly Optimization", description: "Bids, budgets and targeting reviewed weekly based on real performance data." },
      { title: "Transparent Reporting", description: "Clear dashboards showing exactly what's working and what's being cut." },
    ],
    includes: [
      "Amazon PPC (Sponsored Products/Brands/Display)",
      "Flipkart & Meesho Ads management",
      "Campaign structure & keyword strategy",
      "Negative keyword management",
      "Dayparting & bid automation",
      "Competitor conquesting campaigns",
      "New product launch ad strategy",
      "Weekly performance reporting",
    ],
    gallery: [
      { keywords: "computerscreen,data", lock: 4 },
      { keywords: "office,team", lock: 2 },
    ],
    stat: { value: "-30%", label: "Typical ACOS reduction within 60 days" },
    faqs: [
      {
        question: "How quickly will we see ACOS improve?",
        answer: "Most accounts see meaningful ACOS improvement within 4-8 weeks as campaign structure and negative keywords take effect.",
      },
      {
        question: "Do you manage advertising across multiple marketplaces at once?",
        answer: "Yes — we run Amazon, Flipkart and Meesho advertising in parallel, with unified reporting across all channels.",
      },
      {
        question: "What budget do we need to get started?",
        answer: "There's no fixed minimum — we build campaign structure appropriate to your catalog size and current ad budget, then scale as performance proves out.",
      },
    ],
  },
  "creative-studio": {
    tagline: "Photography, video and design that make your listings unmistakably premium.",
    heroImage: { keywords: "stilllife,product", lock: 120 },
    overview: [
      "Buyers decide in seconds whether a listing looks trustworthy. Our creative studio produces product photography, lifestyle imagery, infographics and video content specifically built for marketplace listings — not generic brand photography repurposed for ecommerce.",
      "Every shoot is planned around the specific story your product needs to tell: what problem it solves, how it compares to alternatives, and why it's worth the price. That's paired with brand store design and social creative so your visual identity stays consistent everywhere buyers find you.",
    ],
    benefits: [
      { title: "Studio-Grade Photography", description: "Clean hero shots and lifestyle imagery built to marketplace image specifications." },
      { title: "Conversion Infographics", description: "Feature callouts and comparison graphics that answer buyer objections visually." },
      { title: "Brand Store Design", description: "A cohesive storefront design that reinforces trust across your full catalog." },
      { title: "Video & Motion", description: "Short product demo videos optimized for mobile browsing and listing carousels." },
    ],
    includes: [
      "Studio product photography",
      "Lifestyle & context photography",
      "Infographic design",
      "Product demo videos",
      "Amazon/Flipkart Brand Store design",
      "Social media creative kits",
      "Packaging & label design support",
      "A+ Content visual modules",
    ],
    gallery: [
      { keywords: "productphotography,studio", lock: 15 },
      { keywords: "stilllife,product", lock: 15 },
    ],
    stat: { value: "40%+", label: "Avg. engagement lift from lifestyle imagery" },
    faqs: [
      {
        question: "Do you shoot products remotely or do we need to ship samples?",
        answer: "For studio photography we typically require physical samples shipped to our studio; for digital/infographic-only work, high-res existing images can work.",
      },
      {
        question: "Can you match our existing brand guidelines?",
        answer: "Yes — we work from your brand guidelines where they exist, or help establish a visual identity if you're just getting started.",
      },
      {
        question: "How many images are typically needed per listing?",
        answer: "Most listings perform best with 6-9 images: a clean hero shot, 3-4 infographics/feature callouts, lifestyle context, and packaging or scale reference.",
      },
    ],
  },
  "website-development": {
    tagline: "High-converting Shopify and WooCommerce storefronts.",
    heroImage: { keywords: "typing,laptop", lock: 8 },
    overview: [
      "Your own storefront is where you own the customer relationship — no referral fees, no algorithm dependency, full control over pricing and data. We build Shopify and WooCommerce stores engineered for speed, mobile conversion and seamless checkout, not just visual polish.",
      "Beyond launch, we handle app integrations, performance optimization and ongoing maintenance so your store keeps up as traffic and catalog size grow.",
    ],
    benefits: [
      { title: "Built for Conversion", description: "Checkout flows and product pages designed around proven ecommerce UX patterns." },
      { title: "Fast by Default", description: "Performance-optimized builds that keep load times low even as catalogs scale." },
      { title: "App & API Integration", description: "Payment gateways, inventory sync, CRM and marketplace integrations connected cleanly." },
      { title: "Ongoing Maintenance", description: "Continuous updates, security patches and performance monitoring post-launch." },
    ],
    includes: [
      "Shopify store setup & theme customization",
      "WooCommerce development",
      "Custom checkout & payment gateway integration",
      "App & plugin integration",
      "Site speed optimization",
      "Mobile-first responsive design",
      "Inventory & marketplace sync",
      "Ongoing maintenance & support",
    ],
    gallery: [
      { keywords: "programmer,screen", lock: 13 },
      { keywords: "startup,office", lock: 7 },
    ],
    stat: { value: "<2.5s", label: "Target page load time on new builds" },
    faqs: [
      {
        question: "Shopify or WooCommerce — which should we choose?",
        answer: "Shopify suits brands wanting a managed, low-maintenance platform; WooCommerce suits brands wanting deeper customization on WordPress. We'll recommend based on your catalog, budget and technical needs.",
      },
      {
        question: "Can you migrate our existing store to a new platform?",
        answer: "Yes, we handle full migrations including product data, customer records, order history and SEO redirects.",
      },
      {
        question: "Do you offer ongoing support after launch?",
        answer: "Yes — maintenance retainers cover updates, security, performance monitoring and small feature requests.",
      },
    ],
  },
  "digital-marketing": {
    tagline: "SEO and performance marketing that build demand beyond the marketplace.",
    heroImage: { keywords: "linechart,graph", lock: 4 },
    overview: [
      "Marketplaces are only one part of the funnel. We build SEO and performance marketing programs — Google Ads, Meta Ads, organic search — that drive branded demand and repeat customers, not just one-time marketplace sales.",
      "This is especially valuable for brands running their own Shopify or WooCommerce store alongside marketplaces, where owning acquisition and customer data compounds over time.",
    ],
    benefits: [
      { title: "Organic Growth", description: "Technical and content SEO that builds durable, compounding organic traffic." },
      { title: "Paid Performance", description: "Google and Meta campaigns structured around measurable ROAS, not vanity reach." },
      { title: "Brand Demand", description: "Campaigns designed to build branded search volume that lifts marketplace conversion too." },
      { title: "Full-Funnel Tracking", description: "Attribution set up so you know exactly which channel drives which revenue." },
    ],
    includes: [
      "Technical & on-page SEO",
      "Content & keyword strategy",
      "Google Ads (Search, Shopping, Performance Max)",
      "Meta Ads (Facebook & Instagram)",
      "Email & retention marketing setup",
      "Conversion rate optimization",
      "Analytics & attribution setup",
      "Monthly performance reporting",
    ],
    gallery: [
      { keywords: "computerscreen,data", lock: 4 },
      { keywords: "team,collaboration", lock: 7 },
    ],
    stat: { value: "3.1x", label: "Avg. blended ROAS across managed campaigns" },
    faqs: [
      {
        question: "Do we need our own website to use this service?",
        answer: "It helps, since SEO and most paid channels drive to a website — but we can also run brand-awareness campaigns that support marketplace listings directly.",
      },
      {
        question: "How is this different from marketplace advertising?",
        answer: "Marketplace ads target buyers already searching on that platform. Digital marketing builds demand earlier in the funnel, across Google, social and organic search.",
      },
      {
        question: "How soon can we expect SEO results?",
        answer: "SEO typically shows meaningful movement within 3-6 months, while paid channels can show results within the first few weeks.",
      },
    ],
  },
  "business-consulting": {
    tagline: "Strategic roadmaps for marketplace growth, backed by real seller data.",
    heroImage: { keywords: "businessteam,meeting", lock: 2 },
    overview: [
      "Sometimes the highest-leverage move isn't another ad campaign — it's a clear-eyed strategic plan. We work with founders and category leads to map out marketplace expansion, pricing strategy and category growth, grounded in real performance data rather than generic frameworks.",
      "This often includes deciding which marketplaces to prioritize, when to launch a D2C store, how to structure pricing across channels without triggering price-matching issues, and where operational gaps are quietly capping growth.",
    ],
    benefits: [
      { title: "Marketplace Expansion Strategy", description: "A prioritized plan for which marketplaces and geographies to enter next, and when." },
      { title: "Pricing & Channel Strategy", description: "Cross-channel pricing frameworks that protect margin without triggering conflicts." },
      { title: "Operational Audits", description: "A clear-eyed look at where operations, not demand, are capping your growth." },
      { title: "Founder-Level Access", description: "Direct strategic guidance from senior operators, not a templated audit deck." },
    ],
    includes: [
      "Marketplace expansion roadmaps",
      "Category & competitive analysis",
      "Cross-channel pricing strategy",
      "Operational health audits",
      "D2C vs. marketplace strategy",
      "Growth forecasting & goal setting",
      "Quarterly strategy reviews",
      "Executive-level reporting",
    ],
    gallery: [
      { keywords: "boardroom,meeting", lock: 7 },
      { keywords: "business,handshake", lock: 7 },
    ],
    stat: { value: "500+", label: "Brands guided through growth strategy" },
    faqs: [
      {
        question: "Is this a one-time engagement or ongoing?",
        answer: "Both models are available — a one-time strategic roadmap, or an ongoing quarterly advisory relationship as your business scales.",
      },
      {
        question: "Do you also execute the strategy, or just advise?",
        answer: "We can do either — pair consulting with our marketplace management and marketing services for full execution, or advise while your internal team executes.",
      },
      {
        question: "What size brands is this suited for?",
        answer: "We work with brands from early-stage startups mapping their first marketplace launch through to enterprise brands planning multi-country expansion.",
      },
    ],
  },
  "automation-solutions": {
    tagline: "API integrations and workflow automation that cut manual work.",
    heroImage: { keywords: "automation,factory", lock: 25 },
    overview: [
      "Manual catalog updates, pricing changes and order processing don't scale. We build API integrations and automated workflows that keep inventory, pricing and order data in sync across every marketplace and system you use — without someone updating spreadsheets by hand.",
      "This ranges from simple automated repricing rules to full ERP-to-marketplace integrations that push inventory and order data automatically as your catalog grows.",
    ],
    benefits: [
      { title: "Automated Repricing", description: "Rule-based pricing that reacts to competitor moves and Buy Box status in real time." },
      { title: "Inventory Sync", description: "Stock levels kept accurate across every channel automatically, no manual reconciliation." },
      { title: "ERP & System Integration", description: "Direct API connections between your systems and marketplace platforms." },
      { title: "Time Saved at Scale", description: "Hours of manual catalog and order work eliminated as your SKU count grows." },
    ],
    includes: [
      "Automated repricing rules",
      "Multi-channel inventory sync",
      "ERP / WMS API integration",
      "Order routing automation",
      "WhatsApp & email automation flows",
      "Custom MIS dashboards",
      "Bulk catalog update tooling",
      "Workflow monitoring & alerts",
    ],
    gallery: [
      { keywords: "server,datacenter", lock: 7 },
      { keywords: "circuitboard,technology", lock: 111 },
    ],
    stat: { value: "15+ hrs", label: "Avg. weekly manual work eliminated per client" },
    faqs: [
      {
        question: "Do you integrate with our existing ERP or inventory system?",
        answer: "Yes — we build custom API integrations with most common ERP, WMS and inventory systems, or work with what you already have.",
      },
      {
        question: "Is automated repricing safe for margin?",
        answer: "Yes, repricing rules are built with margin floors so pricing never drops below a threshold you set, even while reacting to competitors automatically.",
      },
      {
        question: "Do we need technical staff on our side to maintain this?",
        answer: "No — we handle setup, monitoring and maintenance of all automation workflows as part of the engagement.",
      },
    ],
  },
}
