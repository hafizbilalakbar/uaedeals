// ---------------------------------------------------------------------------
// site.js — Central site-wide configuration
// ---------------------------------------------------------------------------

export const site = {
  name: "UAE Deals",
  tagline: "UAE Community & Opportunity Network",
  narrativeHeadline: "Your UAE. Your Community. Your Opportunity.",
narrativeSubline:
    "UAE Deals is the UAE's community and opportunity network — emirate-based communities for buying, selling, and services.",
shortStatement:
    "UAE Deals connects UAE buyers and sellers through organized emirate-based WhatsApp communities.",
centralMessage:
    "Helping people across the seven emirates connect through trusted, organized and affordable communities.",
whatCanYouFind: [
    { title: "Buy & Sell Communities", text: "Real Estate, Cars, Electronics, Furniture, Fashion and more — organized by emirate and category.", icon: "ShoppingBag", to: "/groups" },
    { title: "Low-Cost Advertising", text: "Six advertising packages — every one under USD 10, with manual admin review.", icon: "Megaphone", to: "/advertising" },
    { title: "Real Estate Vertical", text: "Property communities, listing types and packages for owners, agents and developers.", icon: "Building2", to: "/real-estate" },
    { title: "Premium Communities", text: "Focused premium networks for professionals who want more organization.", icon: "Gem", to: "/groups?type=premium" },
],
forEveryone: [
    { audience: "Buyers", text: "Find the right community for what you need — in the emirate you live in.", icon: "ShoppingCart" },
    { audience: "Sellers", text: "Publish low-cost ads to relevant communities with admin review.", icon: "Tag" },
    { audience: "Professionals", text: "Connect with focused premium communities for your industry.", icon: "Users" },
],
trustBadges: [
    { label: "Community Moderated", icon: "ShieldCheck" },
    { label: "Category Organized", icon: "LayoutGrid" },
    { label: "UAE Focused", icon: "MapPin" },
    { label: "Transparent Pricing", icon: "BadgeDollarSign" },
    { label: "Admin Reviewed Ads", icon: "ClipboardCheck" },
],
businessOpportunities: {
    eyebrow: "Business Opportunities Across the UAE",
    title: "Find, grow and connect with UAE businesses",
    text: "Explore the emirate-first business directory, and add your business to be considered — each reviewed by the admin before anything is published.",
    cta: "Explore Businesses",
    secondaryCta: "For Employers",
    secondaryTo: "/advertising",
},
whatCanYouFindHeading: "What Can You Find on UAE Deals?",
whatCanYouFindSub: "One network for everything the UAE buys, sells and trades.",
forEveryoneHeading: "For Everyone in the UAE",
forEveryoneSub: "Buyers and sellers — each with a clear path.",
exploreEmirates: {
    eyebrow: "Explore UAE by Emirate",
    title: "Your emirate. Your communities. Your opportunity.",
    sub: "Seven emirates, each with its own category communities. Pick your emirate to get started.",
    cta: "View all Emirates",
    to: "/emirates",
},
  uaeAtAGlanceTitle: "UAE at a Glance",
  uaeAtAGlanceSub: "The seven emirates — clickable, with approximate resident populations.",
  findFasterHeading: "Find What You Need Faster",
  findFasterSub: "Search emirates, categories, communities, businesses and job fields in one place.",
  productLine: "Your product. Your price. Your conversation.",
  productLineNote:
    "UAE Deals provides the audience and community. Buyers and sellers make their own decisions.",
  mission: "Our mission is to make UAE buying and selling simpler, more accessible and more organized by connecting people through relevant communities while keeping privacy, transparency, moderation and user safety at the center of the experience.",
  futureVision:
    "Over time, UAE Deals can evolve from a WhatsApp community network into a larger UAE-focused commerce discovery platform with business profiles, analytics, verified sellers, featured advertisements and a dedicated marketplace experience.",
  location: "United Arab Emirates",
  country: "UAE",
  seoTitle: "UAE Deals | UAE Buy & Sell WhatsApp Community",
  seoDescription:
    "UAE Deals connects UAE buyers and sellers through category-based WhatsApp communities for affordable advertising, product discovery and direct communication.",
  keywords:
    "UAE Deals, UAE buy and sell, Dubai buy sell, WhatsApp community UAE, sell in UAE, buy in UAE, UAE marketplace, UAE classifieds",
  social: {
    whatsapp: "",
    facebook: "",
    instagram: "",
    x: "",
    linkedin: "",
    tiktok: "",
    telegram: "",
  },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "Communities", href: "#communities" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Safety", href: "#safety" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
};

// WhatsApp brand-safe helper text used across the site
export const whatsappWording = {
  connect: "Connect through WhatsApp",
  note: "UAE Deals is an independent community network and is not owned, operated by, or affiliated with WhatsApp.",
};