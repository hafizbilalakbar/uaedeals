import React from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import App from "../src/App.jsx";
import PolicyProvider from "../src/components/PolicyProvider.jsx";
import ToastProvider from "../src/components/ui/Toast.jsx";

const wrap = (entry) =>
  React.createElement(
    MemoryRouter,
    { initialEntries: [entry] },
    React.createElement(
      MotionConfig,
      { reducedMotion: "user" },
      React.createElement(
        ToastProvider,
        null,
        React.createElement(PolicyProvider, null, React.createElement(App))
      )
    )
  );

const cases = [
  {
    path: "/",
    expect: [
      "Explore UAE Deals WhatsApp Communities",
      "Built Around Trust, Privacy",
      "From Community to Deal in 4 Simple Steps",
      "Advertising Packages Built for Every Kind of Seller",
      "It Only Takes a Few Minutes",
      "Not Another Traditional Marketplace",
      "Frequently Asked Questions",
      "Need Help?",
      "Join the UAE",
    ],
  },
  {
    path: "/groups",
    expect: ["The UAE Community &amp; Opportunity Network", "Cars &amp; Vehicles", "Free Public Communities", "Premium Communities"],
  },
  {
    path: "/emirates",
    expect: ["Seven emirates. One opportunity network.", "Dubai"],
  },
  {
    path: "/emirates/dubai",
    expect: ["Dubai", "Across the UAE"],
  },
  {
    path: "/jobs",
    expect: ["UAE Jobs Network", "For Employers"],
  },
  {
    path: "/jobs/communities",
    expect: ["Job Communities Across the UAE"],
  },
  {
    path: "/jobs/for-employers",
    expect: ["Request employer access", "Submit Request"],
  },
  {
    path: "/jobs/dubai",
    expect: ["Jobs in", "Dubai", "All Fields"],
  },
  {
    path: "/businesses",
    expect: ["UAE Business Directory", "Add Your Business"],
  },
  {
    path: "/businesses/add",
    expect: ["Add your business", "Submit Business"],
  },
  {
    path: "/businesses/not-found",
    expect: ["Business not found"],
  },
  {
    path: "/advertising",
    expect: [
      "Advertising Built for Your Kind of Business",
      "What Type of Seller Are You?",
      "Compare All Packages Side by Side",
    ],
  },
  {
    path: "/pricing",
    expect: ["Simple, Honest Pricing"],
  },
  {
    path: "/categories",
    expect: ["Find Your Community by Category", "All UAE Deals Categories"],
  },
  {
    path: "/categories/real-estate",
    expect: ["on UAE Deals", "communities?", "Category"],
  },
  {
    path: "/checkout?package=single&vertical=general",
    expect: ["Complete Your Package Purchase", "Your order", "Checkout"],
  },
  {
    path: "/checkout?package=nonexistent",
    expect: ["Package Not Found"],
  },
  {
    path: "/submit-ad",
    expect: ["Choose a Promotion Package First", "Post Your Ad in a Few Steps"],
  },
  {
    path: "/membership",
    expect: ["Actually Organized"],
  },
  {
    path: "/real-estate",
    expect: [
      "UAE Property Communities, Built Differently",
      "Built for Every Property Seller",
      "Every Way Property Is Listed in the UAE",
    ],
  },
  {
    path: "/no-such-page",
    expect: ["404"],
  },
];

let failed = false;

for (const c of cases) {
  try {
    const html = renderToString(wrap(c.path));
    const missing = c.expect.filter((s) => !html.includes(s));
    if (missing.length > 0) {
      failed = true;
      console.log(`[FAIL] ${c.path} — missing: ${missing.join(", ")}`);
    } else {
      console.log(`[OK] ${c.path} (html length ${html.length})`);
    }
  } catch (err) {
    failed = true;
    console.log(`[ERROR] ${c.path} — ${err.message}`);
  }
}

if (failed) {
  console.error("Smoke test FAILED.");
  process.exit(1);
}
console.log("Smoke test passed: all routes render.");