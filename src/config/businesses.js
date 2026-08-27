// The directory is emirate-first and ADMIN-MANAGED. Businesses start empty:
// they enter through admin review, and only approved entries are published. Never invent business data.

export const businessCategories = [
  "Real Estate & Property",
  "Construction & Engineering",
  "Retail & E-commerce",
  "Restaurants & Cafes",
  "Automotive",
  "Technology & IT",
  "Healthcare & Wellness",
  "Education & Training",
  "Logistics & Transport",
  "Manufacturing & Industrial",
  "Finance & Consulting",
  "Marketing & Media",
  "Beauty & Salons",
  "Home Services",
  "Travel & Tourism",
  "Wholesale & Trade",
  "Other",
];

// Starts empty by design — the admin publishes verified businesses only.
// See the "Add Your Business" flow (/businesses/add) and admin requests inbox.
export const businesses = [];

export const directoryConfig = {
  title: "UAE Business Directory",
  subtitle:
    "Emirate-first business directory. Explore businesses by emirate and category, or add your business for admin review.",
  emptyTitle: "The directory is getting ready",
  emptyText:
    "Businesses appear here once they are approved by the admin. Add your business to be considered — no payment required.",
  note: "Directory entries are managed and reviewed by the UAE Deals admin. Verification badges are only shown for businesses the admin has verified directly.",
};

export function getBusinessCategoryList() {
  return businessCategories;
}