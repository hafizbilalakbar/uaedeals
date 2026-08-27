// ---------------------------------------------------------------------------
// emirates.js — the seven emirates as first-class navigation entities.
//
// Every emirate drives its own dynamic page (/emirates/:slug), mega menu
// entry, featured categories and community groups. This is the single source
// of truth — community data is built FROM these definitions in groups.js.
//
// Images are real UAE imagery (verified URLs). Populations are approximate
// official figures, labelled as such — never fabricated site statistics.
// ---------------------------------------------------------------------------

const img = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

const emirateImages = {
  "abudhabi": "abu-dhabi",
  "dubai": "dubai",
  "sharjah": "sharjah",
  "ajman": "ajman-uae",
  "ras-al-khaimah": "ras-al-khaimah",
  "fujairah": "fujairah",
  "umm-al-quwain": "umm al-quwain",
};
const localImg = (slug) => `/emirates-images/${emirateImages[slug]}.webp`;

// Responsive srcset for an emirate's locally-hosted WebP variants.
// The browser picks the smallest variant that fits the rendered size,
// so thumbnails download ~9 KB instead of a multi-MB original.
const emirateSrcSet = (slug) => {
  const base = emirateImages[slug];
  return [
    `/emirates-images/${base}-320w.webp 320w`,
    `/emirates-images/${base}-768w.webp 768w`,
    `/emirates-images/${base}-1536w.webp 1536w`,
  ].join(", ");
};

export const emirates = [
  {
    id: "abudhabi",
    slug: "abudhabi",
    name: "Abu Dhabi",
    order: 1,
    tagline: "Business, professional & industrial",
    positioning:
      "Abu Dhabi is the UAE's business and professional capital — careers, industry, healthcare, engineering, construction and corporate communities.",
    image: localImg("abudhabi"),
    srcSet: emirateSrcSet("abudhabi"),
    accent: img("1724228701705-42d6b575a09f"),
    population: "≈2.5M",
    glance: "Capital · Industry · Careers",
    categories: ["real-estate", "services", "electronics", "home-living"],
  },
  {
    id: "dubai",
    slug: "dubai",
    name: "Dubai",
    order: 2,
    tagline: "The UAE's largest community network",
    positioning:
      "Dubai is the UAE's most connected marketplace — real estate, cars, technology, fashion and everything in between. Explore Dubai communities across every category.",
    image: localImg("dubai"),
    srcSet: emirateSrcSet("dubai"),
    accent: img("1743368691866-018360c36fad"),
    population: "≈3.6M",
    glance: "Global hub · Free zones · Tourism",
    categories: ["real-estate", "cars", "electronics", "fashion"],
  },
  {
    id: "sharjah",
    slug: "sharjah",
    name: "Sharjah",
    order: 3,
    tagline: "The practical marketplace",
    positioning:
      "Sharjah is the UAE's practical marketplace — manufacturing, furniture, education, services, cars and wholesale, with a strong small-business community.",
    image: localImg("sharjah"),
    srcSet: emirateSrcSet("sharjah"),
    accent: img("1523821741446-edb2b68bb7a0"),
    population: "≈1.8M",
    glance: "Manufacturing · Education · Trade",
    categories: ["electronics", "home-living", "other", "free-deals"],
  },
  {
    id: "ajman",
    slug: "ajman",
    name: "Ajman",
    order: 4,
    tagline: "Practical & community-focused",
    positioning:
      "Ajman is a close-knit, practical community — property, cars, furniture, manufacturing, trading, services and home appliances.",
    image: localImg("ajman"),
    srcSet: emirateSrcSet("ajman"),
    accent: img("1519046904884-53103b34b206"),
    population: "≈0.5M",
    glance: "Community · Manufacturing · Trade",
    categories: ["cars", "electronics", "furniture", "other"],
  },
  {
    id: "ras-al-khaimah",
    slug: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    order: 5,
    tagline: "Tourism, industry & mountains",
    positioning:
      "Ras Al Khaimah blends tourism, hospitality, manufacturing and construction — a growing emirate with a strong industrial and services community.",
    image: localImg("ras-al-khaimah"),
    srcSet: emirateSrcSet("ras-al-khaimah"),
    accent: img("1464822759023-fed622ff2c3b"),
    population: "≈0.4M",
    glance: "Tourism · Manufacturing · Construction",
    categories: ["real-estate", "furniture", "other", "free-deals"],
  },
  {
    id: "fujairah",
    slug: "fujairah",
    name: "Fujairah",
    order: 6,
    tagline: "Logistics, port & coast",
    positioning:
      "Fujairah is the UAE's east-coast hub for logistics, transport and port trading — plus import/export, seafood and warehousing communities.",
    image: localImg("fujairah"),
    srcSet: emirateSrcSet("fujairah"),
    accent: img("1494412574643-ff11b0a5c1c3"),
    population: "≈0.25M",
    glance: "Port · Logistics · Seafood",
    categories: ["electronics", "other", "free-deals"],
  },
  {
    id: "umm-al-quwain",
    slug: "umm-al-quwain",
    name: "Umm Al Quwain",
    order: 7,
    tagline: "Hyper-local & simple",
    positioning:
      "Umm Al Quwain keeps it simple — a hyper-local emirate for buy & sell, cars, property, services, fishing, seafood and tourism.",
    image: localImg("umm-al-quwain"),
    srcSet: emirateSrcSet("umm-al-quwain"),
    accent: img("1439066615861-d1af74d74000"),
    population: "≈0.08M",
    glance: "Local · Simple · Coastal",
    categories: ["other", "free-deals"],
  },
];

// "UAE at a Glance" — the same seven emirates as clickable chips.
export const uaeGlance = emirates.map((e) => ({
  slug: e.slug,
  name: e.name,
  population: e.population,
  glance: e.glance,
}));

export function getEmirate(idOrSlug) {
  return emirates.find((e) => e.id === idOrSlug || e.slug === idOrSlug);
}

export function getEmirateById(id) {
  return emirates.find((e) => e.id === id);
}