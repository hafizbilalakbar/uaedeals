// ---------------------------------------------------------------------------
// navigation.js — public site routes
// ---------------------------------------------------------------------------

export const publicNav = [
  { label: "Explore UAE", to: "/emirates" },
  { label: "Communities", to: "/groups" },
  { label: "Real Estate", to: "/real-estate" },
  { label: "Pricing", to: "/pricing" },
  { label: "Advertising", to: "/advertising" },
  { label: "My Packages", to: "/my-packages" },
  { label: "About", to: "/about" },
  { label: "FAQ", to: "/faq" },
];

// Desktop top-bar items (kept short so the navbar never overflows).
// "Explore UAE" opens a premium mega menu with all seven emirates.
export const desktopNav = [
  { label: "Explore UAE", to: "/emirates", mega: true },
  { label: "Communities", to: "/groups" },
  { label: "Pricing", to: "/pricing" },
  { label: "Advertising", to: "/advertising" },
  { label: "About", to: "/about" },
];

export const footerNav = {
  Discover: [
    { label: "Explore UAE", to: "/emirates" },
    { label: "Real Estate", to: "/real-estate" },
    { label: "Communities", to: "/groups" },
  ],
  Advertising: [
    { label: "Product Advertising", to: "/product-advertise" },
    { label: "Real Estate Advertising", to: "/real-estate/advertise" },
    { label: "My Packages & Orders", to: "/my-packages" },
    { label: "Pricing", to: "/pricing" },
  ],
  Company: [
    { label: "About", to: "/about" },
    { label: "How It Works", to: "/how-it-works" },
    { label: "Membership", to: "/membership" },
    { label: "FAQ", to: "/faq" },
    { label: "Help & Support", to: "/help" },
  ],
  Legal: [
    { label: "Terms of Use", to: "/terms" },
    { label: "Privacy Policy", to: "/privacy" },
    { label: "Refund Policy", to: "/refund-policy" },
    { label: "Disclaimer", to: "/disclaimer" },
    { label: "Community Guidelines", to: "/community-guidelines" },
  ],
};
