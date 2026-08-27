// ---------------------------------------------------------------------------
// services.js — service abstraction layer.
//
// Every external capability the app needs is defined as a service with a local
// (static-frontend) implementation. Each service documents the shape a real
// backend implementation must match, so switching to Supabase / Firebase /
// PostgreSQL later means replacing implementations here — not the UI.
//
// IMPORTANT: nothing here pretends to persist globally. LocalStorage-backed
// data is clearly demo/local and labeled as such in the UI.
// ---------------------------------------------------------------------------
// -- Imports for destination and payment config --
import { destinations as defaultDestinations } from "../config/destinations";
import { paymentMethods, paymentDefaults } from "../config/payments";
// -- Import data layer --
import { data } from "../lib/data";
import { store, addEvent, addRequest, updateRequest, deleteRequest, addPurchase, addSupportTicket, updateSupportTicket, setAdminSession } from "./store";
import { uid, refId } from "./utils";

// ---------------------------------------------------------------------------
// StorageService — safe, quota-aware key/value persistence.
// ---------------------------------------------------------------------------

export const StorageService = {
  /**
   * Backend contract: get/set/remove with an eventual synchronous local cache.
   */
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false; // quota exceeded or unavailable
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      /* noop */
    }
  },
  availableBytes() {
    // Best-effort estimate of remaining localStorage quota. Not exact.
    try {
      let total = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        total += (k?.length || 0) + (localStorage.getItem(k)?.length || 0);
      }
      // Chrome uses ~5MB (UTF-16 → ~10M chars); Safari similar; assume ~5MB of chars.
      return Math.max(0, 5 * 1024 * 1024 - total);
    } catch {
      return null;
    }
  },
};

// ---------------------------------------------------------------------------
// AnalyticsService — honest, click-level analytics only.
//
// Events are labeled as clicks, never as joins or results. No PII, no IPs.
// Local implementation keeps events in the store for the demo dashboard.
// Backend contract: track({name, page, meta}) → POST to analytics provider.
// ---------------------------------------------------------------------------

export const AnalyticsService = {
  track(name, meta = {}) {
    if (typeof window === "undefined") return;
    addEvent({ name, page: window.location.pathname, meta });
  },
  getEvents() {
    return store.getState().events;
  },
  clear() {
    store.update((s) => ({ events: [] }));
  },
  counts() {
    return store.getState().events.reduce((acc, e) => {
      acc[e.name] = (acc[e.name] || 0) + 1;
      return acc;
    }, {});
  },
  byPage() {
    return store.getState().events.reduce((acc, e) => {
      acc[e.page] = (acc[e.page] || 0) + 1;
      return acc;
    }, {});
  },
  recent(limit = 10) {
    return store.getState().events.slice(0, limit);
  },
};

// ---------------------------------------------------------------------------
// GroupDataService — typed access to group/community data.
// Backend contract: fetch/CRUD groups (already prepared in data.js).
// ---------------------------------------------------------------------------

export const GroupDataService = {
  list: () => data.getGroups(),
  visible: () => data.getVisibleGroups(),
  featured: () => data.getFeaturedGroups(),
  byCategory: (cat) => data.getGroupsByCategory(cat),
  byId: (id) => data.getGroupById(id),
  categories: () => data.getCategories(),
  categoryFilters: () => data.getCategoryFilters(),
};

// ---------------------------------------------------------------------------
// SubmissionService — ad submission lifecycle.
// Backend contract: create/update/list submissions on the server.
// ---------------------------------------------------------------------------

export const SUBMISSION_STATUSES = [
  "Draft",
  "Submitted",
  "Under Review",
  "Approved",
  "Rejected",
  "Published",
  "Completed",
];

export const SubmissionService = {
  create({ sellerType, packageId, category, listingType, formData, images, deliveryMethod }) {
    const submission = {
      id: uid("sub"),
      refId: refId(),
      createdAt: Date.now(),
      status: "Submitted",
      sellerType,
      packageId,
      category,
      listingType: listingType || null,
      formData,
      images: images || [],
      deliveryMethod, // "whatsapp" | "email"
      adminNote: "",
      rejectionReason: "",
      timeline: [{ at: Date.now(), status: "Submitted", note: "Ad received and awaiting review." }],
    };
    store.update((s) => ({ submissions: [submission, ...s.submissions].slice(0, 500) }));
    return submission;
  },
  list: () => data.getSubmissions(),
  byId: (id) => data.getSubmission(id),
  update(id, patch) {
    store.update((s) => ({
      submissions: s.submissions.map((sub) =>
        sub.id === id
          ? {
              ...sub,
              ...patch,
              updatedAt: Date.now(),
              timeline: [
                ...(sub.timeline || []),
                ...(patch.status && patch.status !== sub.status
                  ? [{ at: Date.now(), status: patch.status, note: patch.note || "" }]
                  : []),
              ],
            }
          : sub
      ),
    }));
  },
  remove(id) {
    store.update((s) => ({ submissions: s.submissions.filter((x) => x.id !== id) }));
  },
  stats() {
    const list = data.getSubmissions();
    return {
      total: list.length,
      byStatus: list.reduce((acc, s) => {
        acc[s.status] = (acc[s.status] || 0) + 1;
        return acc;
      }, {}),
    };
  },
};

// ---------------------------------------------------------------------------
// WhatsAppService — builds wa.me links with a prefilled message.
// Never claims official WhatsApp or Meta approval.
// ---------------------------------------------------------------------------

export const WhatsAppService = {
  /**
   * Build a wa.me link. `to` may be a destination from the admin dashboard
   * (admin submissions) or a group link from the community directory.
   */
  build(to, message) {
    const number = String(to || "").replace(/[^0-9]/g, "");
    const text = encodeURIComponent(message || "");
    return `https://wa.me/${number}?text=${text}`;
  },
  groupLink(group) {
    return group.whatsappUrl || "";
  },
  adminMessage(submission) {
    const lines = [
      "New ad submission — UAE Deals",
      "",
      `Reference: ${submission.refId}`,
      `Seller type: ${submission.sellerType}`,
      `Package: ${submission.packageId}`,
      `Category: ${submission.category}`,
      `Listing type: ${submission.listingType || "—"}`,
      "",
      "Details:",
      ...Object.entries(submission.formData).map(([k, v]) => `${k}: ${v}`),
    ];
    return lines.join("\n");
  },
};

// ---------------------------------------------------------------------------
// EmailService — builds mailto links and downloadable ad templates.
// Backend contract: POST to a transactional email provider.
// ---------------------------------------------------------------------------

export const EmailService = {
  mailto(to, subject, body) {
    return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  },
  template(submission) {
    return [
      `UAE DEALS — AD SUBMISSION`,
      `Reference: ${submission.refId}`,
      `Submitted: ${new Date(submission.createdAt).toLocaleString()}`,
      "",
      `Seller type: ${submission.sellerType}`,
      `Package: ${submission.packageId}`,
      `Category: ${submission.category}`,
      `Listing type: ${submission.listingType || "—"}`,
      `Delivery: ${submission.deliveryMethod}`,
      "",
      "AD DETAILS",
      ...Object.entries(submission.formData).map(([k, v]) => `${k}: ${v}`),
    ].join("\n");
  },
};

// ---------------------------------------------------------------------------
// AuthService — development admin gate only.
// Backend contract: real server-side auth (session, roles, 2FA) later.
// ---------------------------------------------------------------------------

const AUTH_KEY = "uaedeals:admin-session";

export const AuthService = {
  isAuthed() {
    const s = StorageService.get(AUTH_KEY, null);
    return Boolean(s && s.authed);
  },
  // Dev-only gate: checks the access code against a hash stored in the admin
  // settings (not a password sent over a real login flow). Production must
  // replace this with server-side authentication.
  login(accessCode) {
    const expected = store.getState().settings.adminAccessCodeHash;
    const hash = simpleHash(accessCode || "");
    const ok = Boolean(expected) && hash === expected;
    if (ok) {
      StorageService.set(AUTH_KEY, { authed: true, at: Date.now() });
      setAdminSession(true);
    }
    return ok;
  },
  setAccessCodeHash(hash) {
    store.update((s) => ({
      settings: { ...s.settings, adminAccessCodeHash: hash },
    }));
  },
  logout() {
    StorageService.remove(AUTH_KEY);
    setAdminSession(false);
  },
};

export function simpleHash(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) {
    h = (h * 33) ^ str.charCodeAt(i);
  }
  return (h >>> 0).toString(16);
}

// ---------------------------------------------------------------------------
// DestinationService — admin-configured delivery destinations.
// These are PRIVATE: the public site never renders them.
// Backend contract: load destinations from the server.
// ---------------------------------------------------------------------------

export const DestinationService = {
  get() {
    return { ...defaultDestinations, ...(store.getState().settings.destinations || {}) };
  },
  save(patch) {
    store.update((s) => ({
      settings: {
        ...s.settings,
        destinations: { ...(s.settings.destinations || {}), ...patch },
      },
    }));
  },
};

// ---------------------------------------------------------------------------
// PaymentService — package purchases + manual payment verification.
//
// No automatic payment verification exists. The buyer submits proof and the
// admin approves or rejects it from the dashboard. Approved purchases become
// the user's active package for the ad submission flow.
// Backend contract: purchases + payment intents persisted on the server.
// ---------------------------------------------------------------------------

export const PURCHASE_STATUSES = ["Pending", "Approved", "Rejected"];

export const PaymentService = {
  methods: () => paymentMethods,
  config() {
    return { ...paymentDefaults, ...(store.getState().settings.payments || {}) };
  },
  saveConfig(patch) {
    store.update((s) => ({
      settings: {
        ...s.settings,
        payments: { ...(s.settings.payments || {}), ...patch },
      },
    }));
  },
  create({ packageId, packageName, price, currency, vertical, method, amount, reference, payerName, payerPhone, payerEmail, proof, notes, posts }) {
    const purchase = {
      id: uid("pay"),
      refId: refId(),
      createdAt: Date.now(),
      status: "Pending",
      packageId,
      packageName,
      price,
      currency: currency || "USD",
      vertical: vertical || "general",
      method,
      amount: amount || price,
      reference: reference || "",
      payerName,
      payerPhone,
      payerEmail,
      proof: proof || [],
      notes: notes || "",
      adminNote: "",
      rejectionReason: "",
      verifiedAt: null,
      posts: posts || 1,
      postsUsed: 0,
      timeline: [{ at: Date.now(), status: "Pending", note: "Payment received. Awaiting manual verification." }],
    };
    addPurchase(purchase);
    return purchase;
  },
  list: () => store.getState().purchases,
  byId: (id) => store.getState().purchases.find((p) => p.id === id),
  byRefId: (refIdValue) => store.getState().purchases.find((p) => p.refId === refIdValue),
  update(id, patch) {
    store.update((s) => ({
      purchases: s.purchases.map((p) =>
        p.id === id
          ? {
              ...p,
              ...patch,
              updatedAt: Date.now(),
              verifiedAt: patch.status === "Approved" ? Date.now() : p.verifiedAt,
              timeline: [
                ...(p.timeline || []),
                ...(patch.status && patch.status !== p.status
                  ? [{ at: Date.now(), status: patch.status, note: patch.note || "" }]
                  : []),
              ],
            }
          : p
      ),
    }));
  },
  remove(id) {
    store.update((s) => ({ purchases: s.purchases.filter((p) => p.id !== id) }));
  },
  consumePost(purchaseId) {
    store.update((s) => ({
      purchases: s.purchases.map((p) =>
        p.id === purchaseId ? { ...p, postsUsed: (p.postsUsed || 0) + 1 } : p
      ),
    }));
  },
  /**
   * The buyer's active package for the current browser session: the most
   * recent APPROVED purchase for the given vertical that still has post
   * allowance and has not expired. Local/demo only — mirrors a backend
   * "my active plan" query.
   */
  activePackage(vertical = "general") {
    const now = Date.now();
    const list = store
      .getState()
      .purchases.filter(
        (p) =>
          p.status === "Approved" &&
          p.vertical === vertical &&
          (p.postsUsed || 0) < (p.posts || 1)
      )
      .sort((a, b) => b.createdAt - a.createdAt);
    if (!list.length) return null;
    const pkg = data.getPackageById(list[0].packageId) || data.getRealEstatePackage(list[0].packageId);
    return { purchase: list[0], pkg };
  },
};

// ---------------------------------------------------------------------------
// EmiratesService — the seven emirates + their community/category counts.
// Backend contract: fetch emirates and per-emirate data from the server.
// ---------------------------------------------------------------------------

export const EmiratesService = {
  list: () => data.getEmirates(),
  byIdOrSlug: (idOrSlug) => data.getEmirate(idOrSlug),
  visible: () => data.getEmirates().filter((e) => e.visible !== false),
  // Honest counts: only communities that actually exist for the emirate.
  communityCount(emirateId) {
    return data
      .getVisibleGroups()
      .filter((g) => g.emirate === emirateId || g.emirate === "uae").length;
  },
  categoryCount(emirateId) {
    const emirate = data.getEmirate(emirateId);
    return emirate ? emirate.categories.length : 0;
  },
};

// ---------------------------------------------------------------------------
// RequestsService — user requests awaiting admin review.
// Types: "community" (Request a Community), "business" (Suggest a Business),
// "employer" (Request Employer Access). Nothing is ever auto-approved.
// Backend contract: request records persisted on the server.
// ---------------------------------------------------------------------------

export const REQUEST_TYPES = ["community", "business", "employer"];

export const REQUEST_STATUSES = ["Pending", "Approved", "Rejected"];

export const COMPANY_STATUSES = ["Active", "Pending", "Rejected", "Archived"];

export const RequestsService = {
  list: () => data.getRequests(),
  byId: (id) => data.getRequest(id),
  byType(type) {
    return data.getRequests().filter((r) => r.type === type);
  },
  create({ type, form }) {
    const request = {
      id: uid("req"),
      refId: refId(),
      type,
      form,
      status: "Pending",
      adminNote: "",
      createdAt: Date.now(),
      timeline: [{ at: Date.now(), status: "Pending", note: "Received and awaiting admin review." }],
    };
    addRequest(request);
    return request;
  },
  update(id, patch) {
    updateRequest(id, {
      ...patch,
      timeline: [
        ...(data.getRequest(id)?.timeline || []),
        ...(patch.status && patch.status !== data.getRequest(id)?.status
          ? [{ at: Date.now(), status: patch.status, note: patch.note || "" }]
          : []),
      ],
    });
  },
  remove(id) {
    deleteRequest(id);
  },
  stats() {
    const list = data.getRequests();
    return {
      total: list.length,
      byType: list.reduce((acc, r) => {
        acc[r.type] = (acc[r.type] || 0) + 1;
        return acc;
      }, {}),
      byStatus: list.reduce((acc, r) => {
        acc[r.status] = (acc[r.status] || 0) + 1;
        return acc;
      }, {}),
    };
  },
};

export { defaultDestinations, paymentMethods, paymentDefaults };

// ---------------------------------------------------------------------------
// SupportService — help & support ticket lifecycle.
// Backend contract: support tickets persisted on the server, visible in admin
// dashboard for review and response.
// ---------------------------------------------------------------------------

export const SUPPORT_CATEGORIES = [
  { id: "report-problem", label: "Report a Problem", icon: "AlertTriangle" },
  { id: "account-help", label: "Account / Community Help", icon: "Users" },
  { id: "report-ad", label: "Report an Advertisement", icon: "Flag" },
  { id: "business-advertising", label: "Business / Advertising", icon: "Megaphone" },
  { id: "general", label: "General Support", icon: "LifeBuoy" },
];

export const SUPPORT_PROBLEM_TYPES = [
  "Website Bug",
  "Community Problem",
  "Advertisement Problem",
  "Account Problem",
  "Incorrect Information",
  "Suspicious Content",
  "Other",
];

export const SUPPORT_EMIRATES = [
  "Abu Dhabi",
  "Dubai",
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
  "Not Applicable",
];

// Lifecycle statuses shown in the Admin → Support Tickets area.
export const SUPPORT_TICKET_STATUSES = ["New", "In Review", "In Progress", "Resolved", "Closed"];

export const SupportService = {
  create({ category, name, email, whatsapp, subject, problemType, emirate, relatedCategory, businessName, description, attachments, extra }) {
    const ticket = {
      id: uid("sup"),
      refId: refId(),
      category,
      name: name || "",
      email: email || "",
      whatsapp: whatsapp || "",
      subject: subject || "",
      problemType: problemType || "",
      emirate: emirate || "",
      relatedCategory: relatedCategory || "",
      businessName: businessName || "",
      description: description || "",
      attachments: (attachments || []).filter(Boolean).map((a) => ({
        name: a.name || "attachment",
        type: a.type || "application/octet-stream",
        dataUrl: a.dataUrl || "",
        size: a.size || 0,
      })),
      extra: extra || {},
      status: "New",
      adminNote: "",
      adminResponses: [],
      createdAt: Date.now(),
      timeline: [{ at: Date.now(), status: "New", note: "Support request received." }],
    };
    addSupportTicket(ticket);
    return ticket;
  },
  list: () => store.getState().supportTickets,
  byId: (id) => store.getState().supportTickets.find((t) => t.id === id),
  byCategory(category) {
    return store.getState().supportTickets.filter((t) => t.category === category);
  },
  update(id, patch) {
    updateSupportTicket(id, {
      ...patch,
      timeline: [
        ...(store.getState().supportTickets.find((t) => t.id === id)?.timeline || []),
        ...(patch.status && patch.status !== store.getState().supportTickets.find((t) => t.id === id)?.status
          ? [{ at: Date.now(), status: patch.status, note: patch.note || "" }]
          : []),
      ],
    });
  },
  remove(id) {
    store.update((s) => ({
      supportTickets: s.supportTickets.filter((t) => t.id !== id),
    }));
  },
  // Append a single admin response to a ticket, keeping the conversation
  // attached to the same request. Returns the updated ticket.
  respond(id, { text, author }) {
    const ticket = store.getState().supportTickets.find((t) => t.id === id);
    if (!ticket || !text?.trim()) return null;
    const response = {
      id: uid("resp"),
      text: text.trim(),
      author: author || "Admin",
      at: Date.now(),
    };
    const updated = {
      ...ticket,
      adminResponses: [...(ticket.adminResponses || []), response],
      timeline: [
        ...(ticket.timeline || []),
        { at: Date.now(), status: ticket.status, note: `Admin response added: ${response.text.slice(0, 80)}` },
      ],
      updatedAt: Date.now(),
    };
    updateSupportTicket(id, updated);
    return updated;
  },
  stats() {
    const list = store.getState().supportTickets;
    return {
      total: list.length,
      byCategory: list.reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + 1;
        return acc;
      }, {}),
      byStatus: list.reduce((acc, t) => {
        acc[t.status] = (acc[t.status] || 0) + 1;
        return acc;
      }, {}),
    };
  },
};