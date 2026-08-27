// ---------------------------------------------------------------------------
// contact.js — Contact / support links (admin-configurable)
//
// IMPORTANT: Only use real WhatsApp / contact details supplied by the admin.
// Leave values as "" until real details are provided.
// ---------------------------------------------------------------------------

export const contact = {
  whatsappAdmin: "", // e.g. "https://wa.me/9715XXXXXXXX"
  whatsappPostAd: "", // e.g. "https://wa.me/9715XXXXXXXX?text=..."
  whatsappReport: "", // e.g. "https://wa.me/9715XXXXXXXX?text=..."
  whatsappBusiness: "", // e.g. "https://wa.me/9715XXXXXXXX?text=..."
  whatsappSupport: "", // e.g. "https://wa.me/9715XXXXXXXX?text=..."
  email: "", // e.g. "support@uaedeals.example"
};

// Builds a WhatsApp deep link from a base number + pre-filled text.
export function waLink(number, text) {
  if (!number) return "";
  const clean = String(number).replace(/[^0-9]/g, "");
  if (!clean) return "";
  const base = `https://wa.me/${clean}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}