// ---------------------------------------------------------------------------
// pricing.js — Ad package pricing (admin-configurable)
// ---------------------------------------------------------------------------

export const pricing = {
  currency: "USD",
  plans: [
    {
      id: "single",
      name: "Single Group",
      price: 1,
      unit: "per ad",
      description: "One advertisement published in a single UAE Deals category community.",
      features: [
        "1 category community",
        "Admin review & moderation",
        "Standard listing visibility",
      ],
    },
    {
      id: "multi",
      name: "Multiple Groups",
      price: 5,
      unit: "from",
      description: "Reach several relevant category communities with one advertisement.",
      features: [
        "Multiple relevant category communities",
        "Admin review & moderation",
        "Wider UAE audience reach",
      ],
    },
    {
      id: "featured",
      name: "Featured Promotion",
      price: 0,
      unit: "Custom",
      description: "Custom promotion options for sellers who want extra visibility.",
      features: [
        "Custom placement options",
        "Priority review",
        "Flexible promotion period",
      ],
      custom: true,
    },
  ],
};

export const adFlow = [
  { step: "01", title: "Send Ad Details", text: "Send photos, description, price, location and contact details to the admin." },
  { step: "02", title: "Admin Review", text: "Your advertisement is reviewed against community rules." },
  { step: "03", title: "Select Relevant Categories", text: "Choose the category communities where your ad fits best." },
  { step: "04", title: "Advertisement Published", text: "Approved ads are published in the relevant UAE communities." },
  { step: "05", title: "Buyers Contact Seller", text: "Interested buyers contact you directly on WhatsApp." },
];