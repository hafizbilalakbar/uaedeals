// ---------------------------------------------------------------------------
// payments.js — Payment method catalog + admin-configured credentials.
//
// IMPORTANT: Financial credentials are NEVER hardcoded here. The admin enters
// real details from the protected dashboard (Admin → Settings → Payments).
// Until configured, checkout shows a clear "awaiting configuration" state —
// it never shows fake bank/SadaPay/crypto details to customers.
// ---------------------------------------------------------------------------

export const paymentMethods = [
  {
    id: "bank",
    label: "Bank Transfer",
    icon: "Landmark",
    description: "Transfer the package amount to the UAE Deals bank account, then upload your payment proof.",
    note: "Bank transfers are verified manually by the admin. This can take up to 24 hours on business days.",
  },
  {
    id: "sadapay",
    label: "SadaPay",
    icon: "Wallet",
    description: "Pay instantly with SadaPay (Pakistan) and upload the payment screenshot as proof.",
    note: "SadaPay payments are verified manually by the admin.",
  },
  {
    id: "crypto",
    label: "Crypto",
    icon: "Bitcoin",
    description: "Send the equivalent amount in the coin the admin accepts, on the configured network.",
    note: "Crypto payments are verified manually by the admin. Send only on the listed network.",
  },
];

export const paymentDefaults = {
  methods: ["bank", "sadapay", "crypto"],
  bank: {
    enabled: true,
    configured: false,
    bankName: "",
    accountHolder: "",
    accountNumber: "",
    iban: "",
    swift: "",
    instructions: "",
  },
  sadapay: {
    enabled: true,
    configured: false,
    accountHolder: "",
    accountNumber: "",
    instructions: "",
  },
  crypto: {
    enabled: true,
    configured: false,
    coin: "",
    network: "",
    walletAddress: "",
    qrCode: "",
    instructions: "",
  },
  note: "Payments are verified manually by the UAE Deals admin before a package becomes active.",
  placeholder:
    "Payment details are being configured by the UAE Deals team. Please use Contact Admin to confirm the exact payment instructions before sending any money.",
};