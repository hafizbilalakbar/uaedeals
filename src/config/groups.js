// ---------------------------------------------------------------------------
// groups.js — community data (single source of truth for the admin).
//
// Communities are BUILT from the centralized config: every emirate's category
// become dedicated communities. The admin can edit/hide/feature any of them in the
// admin area — and add their own.
//
// Trust rules (never break these):
//   whatsappUrl: ""      → button renders a "link coming soon" state
//   visible: true/false  → show/hide from public listings
//   featured: true/false → show in featured carousels
//   status: "pending"    → "Joining soon" state, no activity claim
//   status: "active"     → only when the admin has verified the group exists
//   memberCount          → ONLY a verified number, never fabricated
//   memberCountVerifiedAt → ISO date when the count was verified
//   jobTier              → ONLY set by the admin (Popular/Growing/Featured/New)
// ---------------------------------------------------------------------------

import { categories } from "./categories";
import { emirates } from "./emirates";

const g = (id, name, category, description, image, extra = {}) => ({
  id: `cfg-${id}`,
  name,
  category,
  subcategory: extra.subcategory || "",
  emirate: extra.emirate || "uae",
  communityType: extra.communityType || "free",
  jobTier: extra.jobTier || "",
  description,
  image,
  whatsappUrl: extra.whatsappUrl || "",
  featured: Boolean(extra.featured),
  visible: extra.visible !== false,
  status: extra.status || "pending",
  memberCount: extra.memberCount || null,
  memberCountVerifiedAt: extra.memberCountVerifiedAt || null,
  location: extra.location || "UAE",
  tags: extra.tags || [],
  order: extra.order ?? 0,
});

// Category anchor images (existing, verified).
const reImage = categories.find((c) => c.id === "real-estate")?.image;
const businessImage = categories.find((c) => c.id === "real-estate")?.image;

// Nationwide anchor communities (the original category communities).
const anchors = [
  g("real-estate", "Real Estate", "Real Estate", "UAE property buying, selling and rental community", reImage, { featured: true, tags: ["property", "rent", "buy", "sell"], subcategory: "For Sale & Rent", emirate: "uae" }),
  g("cars", "Cars & Vehicles", "Cars", "Cars, bikes and vehicle deals across the UAE", categories.find((c) => c.id === "cars").image, { featured: true, tags: ["cars", "vehicles", "bikes"], emirate: "uae" }),
  g("mobiles", "Mobiles", "Mobiles", "Phones, tablets and mobile accessories community", categories.find((c) => c.id === "mobiles").image, { featured: true, tags: ["phones", "tablets"], emirate: "uae" }),
  g("electronics", "Electronics", "Electronics", "Laptops, TVs, gaming and electronics deals", categories.find((c) => c.id === "electronics").image, { featured: true, tags: ["laptops", "gaming", "tv"], emirate: "uae" }),
  g("furniture", "Furniture", "Furniture", "Modern and pre-loved furniture for UAE homes", categories.find((c) => c.id === "furniture").image, { featured: true, tags: ["sofa", "bed", "office"], emirate: "uae" }),
  g("fashion", "Fashion", "Fashion", "Clothing, accessories and lifestyle fashion", categories.find((c) => c.id === "fashion").image, { featured: true, tags: ["clothing", "watches"], emirate: "uae" }),
  g("home-living", "Home & Living", "Home", "Appliances, decor and everyday essentials", categories.find((c) => c.id === "home-living").image, { tags: ["appliances", "decor"], emirate: "uae" }),
  g("beauty", "Beauty & Personal Care", "Other", "Beauty products, salons and personal care", categories.find((c) => c.id === "beauty").image, { tags: ["beauty", "salon"], emirate: "uae" }),
  g("sports", "Sports & Fitness", "Other", "Fitness gear, sports equipment and memberships", categories.find((c) => c.id === "sports").image, { tags: ["fitness", "gym"], emirate: "uae" }),
  g("baby-kids", "Baby & Kids", "Other", "Baby gear, kids products and family essentials", categories.find((c) => c.id === "baby-kids").image, { tags: ["baby", "kids"], emirate: "uae" }),
  g("free-deals", "Free & Deals", "Other", "Free items, giveaways and community deals", categories.find((c) => c.id === "free-deals").image, { tags: ["free", "deals"], emirate: "uae" }),
  g("other", "Other UAE Deals", "Other", "The general UAE buy & sell community", categories.find((c) => c.id === "other").image, { tags: ["general"], emirate: "uae" }),
];

// Per-emirate category communities — one per category a given emirate offers.
const emirateCategoryGroups = emirates.flatMap((emirate) =>
  emirate.categories
    .map((catId, i) => {
      const cat = categories.find((c) => c.id === catId);
      if (!cat) return null;
      return g(
        `${emirate.slug}-${cat.id}`,
        `${emirate.name} ${cat.name}`,
        cat.filter,
        `The ${emirate.name} ${cat.name.toLowerCase()} community — ${cat.description}`,
        cat.image,
        { emirate: emirate.slug, subcategory: cat.subcategories?.[0] || "", order: 100 + emirate.order * 100 + i }
      );
    })
    .filter(Boolean)
);

// Per-emirate real-estate communities.
const emirateBusinessGroups = emirates.map((emirate) =>
  g(
    `biz-${emirate.slug}`,
    `${emirate.name} Business & Trade`,
    "Business",
    `Business, wholesale and trade conversations for ${emirate.name}.`,
    businessImage,
    { emirate: emirate.slug, communityType: "business", subcategory: "Business & Trade", order: 300 + emirate.order * 10 }
  )
);

// Per-emirate real-estate communities.
const emirateRealEstateGroups = emirates.map((emirate) =>
  g(
    `re-${emirate.slug}`,
    `${emirate.name} Property & Real Estate`,
    "Real Estate",
    `Property buying, selling and rentals in ${emirate.name}.`,
    reImage,
    { emirate: emirate.slug, communityType: "real-estate", subcategory: "For Sale & Rent", order: 350 + emirate.order * 10 }
  )
);

// Premium / paid communities — premium quality visuals, no fabricated
// guarantees. Links and member counts are admin-supplied only.
const premiumCommunities = [
  g("premium-dubai-business", "Dubai Premium Business Network", "Business", "A premium network for Dubai business owners, founders and professionals.", img("1604147706283"), { emirate: "dubai", communityType: "premium", subcategory: "Premium", featured: true, order: 400 }),
  g("premium-uae-property-pro", "UAE Property Professionals Premium", "Real Estate", "Premium community for property professionals across the UAE.", img("1571902943202"), { emirate: "abu-dhabi", communityType: "premium", subcategory: "Premium", order: 401 }),
  g("premium-sharjah-trade", "Sharjah Premium Trade & Supply", "Business", "Premium trade and supply community for Sharjah businesses.", img("1579684385127"), { emirate: "sharjah", communityType: "premium", subcategory: "Premium", order: 402 }),
  g("premium-uae-services", "UAE Premium Services & Suppliers", "Services", "Premium services and supplier community across the Emirates.", img("1590247813693"), { emirate: "uae", communityType: "premium", subcategory: "Premium", order: 403 }),
  g("premium-rak-industry", "RAK Premium Industry Network", "Business", "Premium industrial and manufacturing network for Ras Al Khaimah.", img("1518391846015"), { emirate: "ras-al-khaimah", communityType: "premium", subcategory: "Premium", order: 404 }),
  g("premium-fujairah-trade", "Fujairah Premium Trade & Port", "Business", "Premium trade, port and logistics community for Fujairah.", img("1523821741446"), { emirate: "fujairah", communityType: "premium", subcategory: "Premium", order: 405 }),
];

export const groups = [
  ...anchors,
  ...emirateCategoryGroups,
  ...emirateRealEstateGroups,
  ...premiumCommunities,
];

function img(id, w = 800) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
}