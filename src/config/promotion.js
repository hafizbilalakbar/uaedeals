// ---------------------------------------------------------------------------
// promotion.js — Announcement bar (disable by setting enabled: false)
//
// active: controls promo pricing visibility in PackageCard (admin toggled).
// showOriginalPrice: strike the original price next to the promo price.
// endsAt: optional ISO timestamp. A countdown only renders when this is a
//         real future date set by the admin — never fake urgency.
// ---------------------------------------------------------------------------

export const promotion = {
  enabled: false, // announcement bar is OFF by default until the admin enables a real promotion
  active: false,
  showOriginalPrice: false,
  endsAt: null,
  label: "Launch Promotion",
  text: "Up to 30% OFF Selected Ad Packages",
  limitedTime: true, // when true, "Limited-time offer" label shows
  href: "/advertising",
  cta: "See packages",
};