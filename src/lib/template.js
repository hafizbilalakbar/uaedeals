// ---------------------------------------------------------------------------
// template.js — category-aware ad template engine.
//
// Generates WhatsApp-friendly ad text from the submitted form data. Only
// non-empty fields are included (never "N/A" placeholders). Output is plain
// text with light emoji formatting — compatible with WhatsApp and email.
// ---------------------------------------------------------------------------

export const categoryFields = {
  "Real Estate": [
    { name: "propertyType", label: "Property Type", type: "select", options: ["Apartment", "Villa", "Townhouse", "Office", "Retail", "Warehouse", "Plot / Land", "Room / Bed Space", "Holiday Home"] },
    { name: "purpose", label: "Purpose", type: "select", options: ["For Sale", "For Rent", "Off-Plan", "Short-Term Rental"] },
    { name: "bedrooms", label: "Bedrooms", type: "select", options: ["Studio", "1", "2", "3", "4+"] },
    { name: "bathrooms", label: "Bathrooms", type: "select", options: ["1", "2", "3", "4+"] },
    { name: "furnished", label: "Furnished", type: "select", options: ["Unfurnished", "Furnished", "Partly Furnished"] },
    { name: "area", label: "Area (sq ft)", type: "text" },
  ],
  Cars: [
    { name: "make", label: "Make", type: "text" },
    { name: "model", label: "Model", type: "text" },
    { name: "year", label: "Year", type: "text" },
    { name: "condition", label: "Condition", type: "select", options: ["Brand New", "Used – Excellent", "Used – Good", "Used – Fair"] },
    { name: "mileage", label: "Mileage (km)", type: "text" },
    { name: "bodyType", label: "Body Type", type: "select", options: ["Sedan", "SUV", "Hatchback", "Coupe", "Pickup", "Van", "Bike"] },
  ],
  Mobiles: [
    { name: "brand", label: "Brand", type: "text" },
    { name: "model", label: "Model", type: "text" },
    { name: "storage", label: "Storage", type: "select", options: ["64GB", "128GB", "256GB", "512GB", "1TB"] },
    { name: "condition", label: "Condition", type: "select", options: ["Brand New", "Used – Excellent", "Used – Good", "Used – Fair"] },
    { name: "color", label: "Color", type: "text" },
  ],
  Electronics: [
    { name: "brand", label: "Brand", type: "text" },
    { name: "model", label: "Model", type: "text" },
    { name: "condition", label: "Condition", type: "select", options: ["Brand New", "Used – Excellent", "Used – Good", "Used – Fair"] },
    { name: "warranty", label: "Warranty", type: "select", options: ["None", "3 Months", "6 Months", "1 Year", "Manufacturer Warranty"] },
  ],
  Furniture: [
    { name: "itemType", label: "Item Type", type: "text" },
    { name: "condition", label: "Condition", type: "select", options: ["Brand New", "Used – Excellent", "Used – Good", "Used – Fair"] },
    { name: "dimensions", label: "Dimensions / Size", type: "text" },
  ],
  Jobs: [
    { name: "role", label: "Role / Position", type: "text" },
    { name: "employmentType", label: "Employment Type", type: "select", options: ["Full-Time", "Part-Time", "Contract", "Freelance"] },
    { name: "salary", label: "Salary / Package", type: "text" },
    { name: "company", label: "Company", type: "text" },
  ],
  Services: [
    { name: "serviceType", label: "Service Type", type: "text" },
    { name: "availability", label: "Availability", type: "text" },
    { name: "coverage", label: "Coverage / Area", type: "text" },
  ],
  Fashion: [
    { name: "itemType", label: "Item Type", type: "text" },
    { name: "brand", label: "Brand", type: "text" },
    { name: "size", label: "Size", type: "text" },
    { name: "condition", label: "Condition", type: "select", options: ["Brand New", "Used – Excellent", "Used – Good", "Used – Fair"] },
  ],
  Business: [
    { name: "offerType", label: "Offer Type", type: "text" },
    { name: "quantity", label: "Quantity Available", type: "text" },
    { name: "minOrder", label: "Minimum Order", type: "text" },
  ],
  Home: [
    { name: "itemType", label: "Item Type", type: "text" },
    { name: "brand", label: "Brand", type: "text" },
    { name: "condition", label: "Condition", type: "select", options: ["Brand New", "Used – Excellent", "Used – Good", "Used – Fair"] },
  ],
  Other: [
    { name: "itemType", label: "Item Type", type: "text" },
    { name: "condition", label: "Condition", type: "select", options: ["Brand New", "Used – Excellent", "Used – Good", "Used – Fair"] },
  ],
};

export function getFieldsForCategory(category) {
  return categoryFields[category] || categoryFields.Other;
}

function cleanValue(v) {
  if (v == null) return "";
  return String(v).trim();
}

/**
 * Build the ad text. Category-aware, omits empty fields, WhatsApp-compatible.
 * Includes the premium deal header, price with offer/discount, key details,
 * description, features, photos count and seller contact — exactly as the
 * WhatsApp-style live preview renders it.
 */
export function buildAdTemplate({ formData, images, sellerTypeLabel = "", premium = false }) {
  const lines = [];
  const f = formData || {};

  const title = cleanValue(f.title);
  if (premium) {
    lines.push("🔥 PREMIUM UAE DEAL");
    lines.push("");
  }

  if (title) {
    lines.push(`📌 ${title}`);
    lines.push("");
  }

  if (sellerTypeLabel) lines.push(`🏷️ Seller: ${sellerTypeLabel}`);
  if (f.category) lines.push(`Category: ${f.category}`);
  if (f.listingType) lines.push(`Listing Type: ${f.listingType}`);

  const fields = getFieldsForCategory(f.category);
  const keyDetails = [];
  for (const field of fields) {
    const v = cleanValue(f[field.name]);
    if (v) keyDetails.push(`${field.label}: ${v}`);
  }
  if (keyDetails.length) {
    lines.push("");
    lines.push("Key Details");
    for (const d of keyDetails) lines.push(`• ${d}`);
  }

  const hasPrice = Boolean(f.price);
  if (hasPrice) {
    lines.push("");
    lines.push(`💰 Price: ${f.price} ${f.currency || "AED"}`);
    if (f.oldPrice && Number(f.oldPrice) > Number(f.price)) {
      lines.push(`~~was ${f.oldPrice} ${f.currency || "AED"}~~ (${Math.round((1 - Number(f.price) / Number(f.oldPrice)) * 100)}% off)`);
    }
  }
  if (f.offer) lines.push(`🎉 Offer: ${f.offer}`);
  if (f.location) lines.push(`📍 Location: ${f.location}`);

  const features = Array.isArray(f.features)
    ? f.features
    : String(f.features || "").split("\n").map((s) => s.trim()).filter(Boolean);
  if (features.length) {
    lines.push("");
    lines.push("✨ Key Features");
    for (const feat of features) lines.push(`• ${feat}`);
  }

  if (f.description) {
    lines.push("");
    lines.push(f.description.trim());
  }

  if (images && images.length) {
    lines.push("");
    lines.push(`📸 ${images.length} photo${images.length === 1 ? "" : "s"} attached`);
  }

  lines.push("");
  if (f.contactName) lines.push(`👤 ${f.contactName}`);
  if (f.contactPhone) lines.push(`📱 Phone / WhatsApp: ${f.contactPhone}`);
  if (f.contactEmail) lines.push(`📧 Email: ${f.contactEmail}`);
  if (f.cta) lines.push(`📩 ${f.cta}`);

  lines.push("");
  lines.push("—");
  lines.push("Posted via UAE Deals UAE Buy & Sell community.");

  return lines.join("\n");
}

/**
 * Email subject for the submission.
 */
export function buildEmailSubject({ formData }) {
  const f = formData || {};
  const title = cleanValue(f.title);
  return title ? `Ad Submission — ${title}` : "New Ad Submission — UAE Deals";
}