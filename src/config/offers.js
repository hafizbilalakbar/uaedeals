// ---------------------------------------------------------------------------
// offers.js — controlled, rotating offer banners.
//
// Offers are factual and admin-controllable. endsAt is ONLY for a real
// configured end date — a countdown renders only when it is a future date.
// Never invent offers, savings or deadlines.
// ---------------------------------------------------------------------------

export const offers = [
  {
    id: "low-cost-packages",
    label: "Low-Cost Packages",
    text: "Six low-cost advertising packages — every one under USD 10.",
    cta: "See Pricing",
    href: "/advertising",
  },
  {
    id: "premium-communities",
    label: "Premium Communities",
    text: "Premium communities for focused, organized professional networks.",
    cta: "Explore Premium",
    href: "/groups?type=premium",
  },
];