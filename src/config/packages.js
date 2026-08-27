// ---------------------------------------------------------------------------
// packages.js — Affordable advertising packages (admin-configurable)
//
// Business model: UAE Deals sells LOW-COST ad exposure. No package exceeds
// $10. Seller type is a classification/profile field and is NEVER a separate
// payment — the package you buy controls the promotion (posts, communities,
// duration, featured placement).
//
// Currency: configurable. Default USD (actual business model). To switch to
// AED, change `currency` below — no automatic conversion is implied.
// ---------------------------------------------------------------------------

export const currency = "USD";

// ---------------------------------------------------------------------------
// Seller types — classification only. Helps personalize the experience and
// recommend a package. Never a fee.
// ---------------------------------------------------------------------------

export const sellerTypes = [
  {
    id: "individual",
    label: "Individual Seller",
    shortLabel: "Individual",
    icon: "UserRound",
    description:
      "Casual UAE residents selling personal, used or household items — mobiles, furniture, cars, electronics, baby, fashion and more.",
    suggestedPackage: "single",
  },
  {
    id: "home-business",
    label: "Home Business",
    shortLabel: "Home Business",
    icon: "Home",
    description:
      "Home-based sellers, side businesses, Instagram/WhatsApp sellers, homemade products, cakes, clothing, perfumes and small services.",
    suggestedPackage: "duo",
  },
  {
    id: "brand",
    label: "Brand & Manufacturer",
    shortLabel: "Brand",
    icon: "BadgeCheck",
    description:
      "UAE brands and businesses promoting their own products with options for repeated promotion and wider category exposure.",
    suggestedPackage: "spotlight",
  },
  {
    id: "retailer",
    label: "Retailer & Reseller",
    shortLabel: "Retailer",
    icon: "Store",
    description:
      "Shops, dealers, resellers and online sellers that promote regularly and benefit from repeated posts.",
    suggestedPackage: "pro",
  },
  {
    id: "wholesaler",
    label: "Wholesaler & Distributor",
    shortLabel: "Wholesaler",
    icon: "Truck",
    description:
      "B2B sellers, suppliers and distributors moving bulk or trade volumes across several relevant communities.",
    suggestedPackage: "premium",
  },
];

// ---------------------------------------------------------------------------
// Advertising packages — every plan is a set of ad posts across relevant
// UAE communities. Prices are deliberate and low. No package > $10.
// ---------------------------------------------------------------------------

export const packages = [
  {
    id: "single",
    name: "Single Post",
    badge: "",
    price: 2.99,
    originalPrice: null,
    currency,
    unit: "per package",
    bestFor: "One advertisement for casual sellers",
    description:
      "A single ad post published in one relevant UAE community. The simplest, lowest-cost way to start.",
    posts: 1,
    communityLimit: 1,
    validityDays: 7,
    featuredPlacement: false,
    priorityReview: false,
    categoryCoverage: "1 relevant community",
    frequency: "1 advertisement post",
    moderation: "Standard admin review",
    cta: "Choose Single Post",
    features: [
      "1 advertisement post",
      "Published in 1 relevant UAE community",
      "Standard admin review & moderation",
      "7-day promotion window",
    ],
    recommended: false,
    popular: false,
    status: "active",
  },
  {
    id: "duo",
    name: "Community Pair",
    badge: "",
    price: 3.99,
    originalPrice: null,
    currency,
    unit: "per package",
    bestFor: "Sellers who want two relevant communities",
    description:
      "One ad post in up to two relevant communities — wider exposure for a still-tiny price.",
    posts: 1,
    communityLimit: 2,
    validityDays: 7,
    featuredPlacement: false,
    priorityReview: false,
    categoryCoverage: "Up to 2 relevant communities",
    frequency: "1 advertisement post",
    moderation: "Standard admin review",
    cta: "Choose Community Pair",
    features: [
      "1 advertisement post",
      "Published in up to 2 relevant communities",
      "Standard admin review & moderation",
      "7-day promotion window",
    ],
    recommended: false,
    popular: false,
    status: "active",
  },
  {
    id: "value",
    name: "Value Bundle",
    badge: "BEST VALUE",
    price: 4.99,
    originalPrice: null,
    currency,
    unit: "per package",
    bestFor: "Home businesses and small sellers posting a few items",
    description:
      "Three ad posts across up to three relevant communities — the sweet spot for most UAE sellers.",
    posts: 3,
    communityLimit: 3,
    validityDays: 14,
    featuredPlacement: false,
    priorityReview: true,
    categoryCoverage: "Up to 3 relevant communities",
    frequency: "3 advertisement posts",
    moderation: "Priority admin review",
    cta: "Choose Value Bundle",
    features: [
      "3 advertisement posts",
      "Published in up to 3 relevant communities",
      "Priority admin review & moderation",
      "14-day promotion window",
    ],
    recommended: true,
    popular: false,
    status: "active",
  },
  {
    id: "pro",
    name: "Pro Package",
    badge: "",
    price: 6.99,
    originalPrice: null,
    currency,
    unit: "per package",
    bestFor: "Retailers and resellers posting regularly",
    description:
      "Five ad posts across up to four relevant communities with featured visibility.",
    posts: 5,
    communityLimit: 4,
    validityDays: 21,
    featuredPlacement: true,
    priorityReview: true,
    categoryCoverage: "Up to 4 relevant communities",
    frequency: "5 advertisement posts",
    moderation: "Priority admin review",
    cta: "Choose Pro Package",
    features: [
      "5 advertisement posts",
      "Published in up to 4 relevant communities",
      "Featured visibility included",
      "Priority admin review & moderation",
      "21-day promotion window",
    ],
    recommended: false,
    popular: true,
    status: "active",
  },
  {
    id: "spotlight",
    name: "Spotlight Package",
    badge: "MOST POPULAR",
    price: 8.99,
    originalPrice: null,
    currency,
    unit: "per package",
    bestFor: "Brands and growing businesses",
    description:
      "Eight ad posts across up to five relevant communities with featured placement and priority handling.",
    posts: 8,
    communityLimit: 5,
    validityDays: 30,
    featuredPlacement: true,
    priorityReview: true,
    categoryCoverage: "Up to 5 relevant communities",
    frequency: "8 advertisement posts",
    moderation: "Priority review & brand check",
    cta: "Choose Spotlight Package",
    features: [
      "8 advertisement posts",
      "Published in up to 5 relevant communities",
      "Featured visibility included",
      "Priority admin review & moderation",
      "30-day promotion window",
    ],
    recommended: false,
    popular: true,
    status: "active",
  },
  {
    id: "premium",
    name: "Premium Reach",
    badge: "BUSINESS",
    price: 9.99,
    originalPrice: null,
    currency,
    unit: "per package",
    bestFor: "Wholesalers and businesses needing the widest reach",
    description:
      "Twelve ad posts across all relevant communities with featured placement and priority support.",
    posts: 12,
    communityLimit: 0, // 0 = all relevant communities
    validityDays: 30,
    featuredPlacement: true,
    priorityReview: true,
    categoryCoverage: "All relevant communities",
    frequency: "12 advertisement posts",
    moderation: "Priority review & business check",
    cta: "Choose Premium Reach",
    features: [
      "12 advertisement posts",
      "Published across all relevant communities",
      "Featured visibility included",
      "Priority admin review & moderation",
      "30-day promotion window",
      "Priority support",
    ],
    recommended: false,
    popular: false,
    status: "active",
  },
];

// ---------------------------------------------------------------------------
// Recurring / business plans — optional, separate from one-time packages.
// Kept simple and affordable (under $10) for recurring businesses.
// ---------------------------------------------------------------------------

export const businessPromotion = {
  options: [
    {
      id: "starter",
      name: "Starter",
      price: 2.99,
      unit: "per week",
      posts: 2,
      text: "Repeated weekly promotion with 2 posts in up to 2 relevant communities.",
    },
    {
      id: "growth",
      name: "Growth",
      badge: "BEST VALUE",
      price: 4.99,
      unit: "per week",
      posts: 5,
      text: "5 posts per week across up to 3 relevant communities with priority review.",
    },
    {
      id: "business",
      name: "Business",
      badge: "BUSINESS",
      price: 8.99,
      unit: "per week",
      posts: 10,
      text: "10 posts per week across up to 5 relevant communities with featured placement.",
    },
  ],
  note:
    "Recurring plans provide repeated visibility through the communities. They do not guarantee a specific number of impressions, leads or sales.",
};

export function suggestedPackageFor(sellerTypeId) {
  const st = sellerTypes.find((s) => s.id === sellerTypeId);
  if (!st) return packages.find((p) => p.id === "single");
  return packages.find((p) => p.id === st.suggestedPackage) || packages[0];
}