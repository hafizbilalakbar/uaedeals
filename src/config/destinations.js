// ---------------------------------------------------------------------------
// destinations.js — PRIVATE admin destinations.
//
// These are administrative delivery destinations. They are NEVER rendered on
// the public website. They are editable from the Admin Dashboard →
// "Submission Destinations". Because this is a static frontend, these values
// live in client-side JS and cannot be treated as true secrets — they should
// move to a secure backend / environment variable before production.
// ---------------------------------------------------------------------------

export const destinations = {
  whatsapp: "+923096762902", // admin WhatsApp destination
  email: "devexpohub@gmail.com", // admin email destination
  // Optional future backend endpoints (empty until a backend exists)
  api: {
    submissionEndpoint: "",
    uploadEndpoint: "",
  },
};