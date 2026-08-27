// ---------------------------------------------------------------------------
// policies.js — Legal, disclaimer, privacy, refund & community rules content
//
// All wording is centralized for easy review by a qualified UAE legal
// professional before production launch.
// ---------------------------------------------------------------------------

export const policies = {
  legalDisclaimer: {
    title: "Legal Information & Disclaimer",
    updated: "Awaiting legal review",
    paragraphs: [
      "UAE Deals is an advertising and community management platform.",
      "UAE Deals does not own products.",
      "UAE Deals does not purchase inventory.",
      "UAE Deals does not guarantee sellers or buyers.",
      "UAE Deals does not process or guarantee private transactions between users.",
      "Users must independently verify products, sellers, documents, payment methods and delivery arrangements.",
      "UAE Deals is not responsible for disputes, fraud, damaged products, delivery failures, payment losses or private agreements between users, except where applicable law provides otherwise.",
    ],
  },
  refund: {
    title: "Refund Policy",
    lead: "Keep it simple: refunds apply only to platform-side failures.",
    paragraphs: [
      "If an advertisement is paid for but cannot be published because of a platform-side technical issue, the customer may be eligible for a refund according to the refund policy.",
      "Ads rejected because they violate community rules are not automatically eligible for refunds.",
    ],
    note: "The full refund terms are provided to the customer at the time of purchase and should be reviewed by a qualified legal professional before production launch.",
  },
  privacy: {
    title: "Your Privacy Matters",
    intro:
      "UAE Deals is designed with privacy awareness in mind. The platform avoids unnecessary collection and exposure of personal information.",
    points: [
      "No public display of member phone numbers.",
      "No unnecessary personal information is collected.",
      "Controlled advertising submission through the admin.",
      "Clear community rules that protect community members.",
      "Responsible handling of submitted advertisement information.",
      "Clear guidance on safety, reporting and blocking.",
    ],
    caveat:
      "This statement reflects the current design intent. Full privacy details are provided in the Privacy Policy below and should be reviewed before production launch.",
  },
  terms: {
    title: "Terms & Community Rules",
    intro:
      "Membership and participation in UAE Deals communities is subject to these terms and the community rules.",
    rules: [
      "No illegal products",
      "No fraudulent advertisements",
      "No misleading information",
      "No duplicate spam posts",
      "No abusive content",
      "No impersonation",
      "No stolen products",
      "No prohibited services",
      "No suspicious payment requests",
      "No harassment",
      "No fake identities or misleading business claims",
    ],
    note: "Ads are subject to community rules and moderation. Violations may result in removal or exclusion from the communities.",
  },
};

// Full policy documents for the PolicyModal (kept concise & human-readable).
export const policyDocs = {
  privacy: {
    title: "Privacy Policy",
    sections: [
      {
        heading: "What We Keep Minimal",
        body: "UAE Deals is designed to collect only the information needed to run its advertising and community services. We avoid unnecessary personal information wherever possible.",
      },
      {
        heading: "Phone Numbers",
        body: "Member phone numbers are not publicly displayed on this website. Sellers share contact details directly with interested buyers on their own terms within the communities.",
      },
      {
        heading: "Advertisement Submissions",
        body: "When you submit an advertisement, you provide product details, description, price, location and contact information. This information is used to review, moderate and publish approved advertisements in relevant category communities.",
      },
      {
        heading: "Your Choices",
        body: "You can decline to submit personal information beyond what is needed to process an advertisement. Community members decide which contact details they share with buyers and sellers.",
      },
      {
        heading: "Contact",
        body: "Questions about privacy can be directed to the admin using the contact options on this website. This policy should be reviewed by a qualified legal professional before production launch.",
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    sections: [
      {
        heading: "Platform Role",
        body: "UAE Deals is an advertising and community management platform. It does not own, sell, or hold products, and it does not act as a financial intermediary.",
      },
      {
        heading: "Your Responsibility",
        body: "Buyers and sellers remain responsible for independently verifying products, sellers, payments, documents, delivery arrangements and transaction details before completing a deal.",
      },
      {
        heading: "No Transaction Guarantees",
        body: "UAE Deals does not process or guarantee private transactions between users and is not responsible for disputes, fraud, damaged products, delivery failures or payment losses except where applicable law provides otherwise.",
      },
      {
        heading: "Community Conduct",
        body: "Members must follow the community rules. Violations such as illegal products, fraud, spam, abuse, impersonation or harassment may lead to removal from the communities.",
      },
    ],
  },
  refund: {
    title: "Refund Policy",
    sections: [
      {
        heading: "Platform-Side Technical Failure",
        body: "If an advertisement is paid for but cannot be published because of a platform-side technical issue, the customer may be eligible for a refund according to this policy.",
      },
      {
        heading: "Rejected Advertisements",
        body: "Ads rejected because they violate community rules are not automatically eligible for refunds.",
      },
      {
        heading: "Processing",
        body: "Eligible refunds are processed through the original payment method within a reasonable period. Full terms are provided at the time of purchase.",
      },
    ],
  },
  rules: {
    title: "Community Rules",
    sections: [
      {
        heading: "Respect the Community",
        body: "UAE Deals communities are moderated spaces. We actively work to reduce spam, misleading advertisements and suspicious content through community rules and moderation.",
      },
      {
        heading: "Prohibited Content",
        body: "No illegal products, fraudulent advertisements, misleading information, duplicate spam posts, abusive content, impersonation, stolen products, prohibited services, suspicious payment requests, harassment, or fake identities.",
      },
      {
        heading: "Reporting",
        body: "If you see something that violates these rules, report it to the admin. Suspicious activity is reviewed and can lead to removal from the communities.",
      },
    ],
  },
  safety: {
    title: "Safety Guidance",
    sections: [
      {
        heading: "Verify Before You Pay",
        body: "Always verify the seller, the product, documents, payment details and delivery arrangements before making any payment.",
      },
      {
        heading: "Meet Safely",
        body: "For in-person deals, choose public, well-populated locations. UAE Deals communities operate across different emirates, so arrange meeting points carefully.",
      },
      {
        heading: "Payment Awareness",
        body: "Be cautious of unusual payment requests, overpayment scams, advance-fee requests or pressure to pay quickly. Never share banking passwords or OTPs.",
      },
      {
        heading: "Report Suspicious Activity",
        body: "UAE Deals works to reduce risk through moderation, community rules, reporting and safety guidance — but cannot guarantee that fraud will never occur. Report anything suspicious to the admin.",
      },
    ],
  },
};

// Short labels used in the Privacy section + footer
export const policyLinks = [
  { id: "privacy", label: "Privacy Policy" },
  { id: "terms", label: "Terms & Community Rules" },
  { id: "refund", label: "Refund Policy" },
  { id: "rules", label: "Community Rules" },
  { id: "safety", label: "Safety Guidance" },
];