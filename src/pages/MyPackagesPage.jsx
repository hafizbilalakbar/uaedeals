import React, { useEffect, useState } from "react";
import {
  Package, Clock, Check, X, Zap, ShoppingBag, FileText, ArrowRight, Tag, Building2,
  Download, Copy, User, CreditCard, BarChart3, Eye, Calendar, Hash, ShieldCheck,
  MessageCircle, Mail, Send,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/ui/PageHero";
import Button from "../components/ui/Button";
import { PaymentService, SubmissionService } from "../lib/services";
import { useStore } from "../lib/store";
import { usePageMeta } from "../lib/seo";
import { cn, formatDate, getUserId, copyText, downloadText } from "../lib/utils";
import { useToast } from "../components/ui/Toast";

const STATUS_TONE = {
  Pending: "amber", Approved: "green", Rejected: "red",
  Submitted: "blue", "Under Review": "blue", Published: "green", Draft: "gray", Completed: "gray",
};
const STATUS_LABEL = {
  Pending: "Pending Verification", Approved: "Approved", Rejected: "Rejected",
  Submitted: "Submitted", "Under Review": "Under Review", Published: "Published",
};
const METHOD_LABEL = { bank: "Bank Transfer", sadapay: "SadaPay", crypto: "Crypto" };
const VERT = {
  general: { label: "Product Advertising", icon: Tag, color: "green" },
  "real-estate": { label: "Real Estate Advertising", icon: Building2, color: "red" },
};

function Badge({ tone, children, size = "sm" }) {
  const m = {
    amber: "bg-amber-50 text-amber-700 ring-amber-200",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    red: "bg-red-50 text-red-700 ring-red-200",
    blue: "bg-sky-50 text-sky-700 ring-sky-200",
    gray: "bg-ink/5 text-ink/50 ring-ink/10",
  };
  const s = {
    sm: "px-2 py-0.5 text-[11px]",
    md: "px-2.5 py-1 text-xs",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full font-bold ring-1 ring-inset", m[tone] || m.gray, s[size])}>
      {children}
    </span>
  );
}

function buildReceipt(p, userId) {
  return [
    "═══════════════════════════════════════",
    "         UAE DEALS — PAYMENT RECEIPT",
    "═══════════════════════════════════════",
    "",
    `  User ID:         ${userId}`,
    `  Reference:       ${p.refId}`,
    `  Package:         ${p.packageName}`,
    `  Vertical:        ${VERT[p.vertical]?.label || p.vertical}`,
    `  Amount:          ${p.currency} ${p.price}`,
    `  Payment Method:  ${METHOD_LABEL[p.method] || p.method}`,
    `  Status:          ${p.status}`,
    `  Ordered:         ${new Date(p.createdAt).toLocaleString()}`,
    `  Posts:           ${p.postsUsed || 0} / ${p.posts || 1} used`,
    "",
    p.adminNote ? `  Admin Note:      ${p.adminNote}` : "",
    p.rejectionReason ? `  Rejection:       ${p.rejectionReason}` : "",
    "",
    "═══════════════════════════════════════",
    "  Thank you for choosing UAE Deals.",
    "═══════════════════════════════════════",
  ].filter(Boolean).join("\n");
}

function StatCard({ icon: Icon, label, value, sub, tone = "green" }) {
  const tones = {
    green: "from-brand-green-600 to-brand-green-800",
    red: "from-brand-red-500 to-brand-red-700",
    amber: "from-amber-500 to-amber-700",
    blue: "from-sky-500 to-sky-700",
    ink: "from-ink/60 to-ink/80",
  };
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-soft ring-1 ring-ink/5">
      <div className={cn("absolute -right-4 -top-4 h-20 w-20 rounded-full bg-gradient-to-br opacity-10", tones[tone])} />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-ink/40">{label}</p>
          <p className="mt-1 font-display text-2xl font-extrabold text-ink">{value}</p>
          {sub && <p className="mt-0.5 text-xs text-ink/45">{sub}</p>}
        </div>
        <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white", tones[tone])}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

function OrdersTable({ purchases, userId }) {
  const toast = useToast();
  const [expanded, setExpanded] = useState(null);

  const copyReceipt = async (p) => {
    const ok = await copyText(buildReceipt(p, userId));
    toast[ok ? "success" : "error"](ok ? "Receipt copied." : "Could not copy.");
  };

  if (purchases.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-ink/15 bg-white p-12 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ink/5 text-ink/25">
          <CreditCard className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-display text-lg font-extrabold text-ink">No Orders Yet</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-ink/50">Start by choosing an advertising package.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Button to="/product-advertise" variant="primary" size="sm">Product Advertising</Button>
          <Button to="/real-estate/advertise" variant="red" size="sm">Real Estate Advertising</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/8 bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead>
            <tr className="border-b border-ink/8 bg-cream/50">
              {["Reference", "Package", "Type", "Amount", "Method", "Posts", "Status", "Date", ""].map((h) => (
                <th key={h} className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-ink/40">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/6">
            {purchases.map((p) => {
              const tone = STATUS_TONE[p.status] || "gray";
              const v = VERT[p.vertical] || VERT.general;
              const isOpen = expanded === p.id;
              return (
                <React.Fragment key={p.id}>
                  <tr className="group cursor-pointer hover:bg-cream/30" onClick={() => setExpanded(isOpen ? null : p.id)}>
                    <td className="px-4 py-3.5">
                      <span className="font-mono text-xs font-bold text-brand-green-800">{p.refId}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="font-semibold text-ink">{p.packageName}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge tone={v.color === "red" ? "red" : "green"} size="md">{v.label.split(" ")[0]}</Badge>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-ink">{p.currency} {p.price}</td>
                    <td className="px-4 py-3.5 text-ink/60">{METHOD_LABEL[p.method] || p.method}</td>
                    <td className="px-4 py-3.5">
                      <span className="font-mono text-xs font-bold text-ink/70">{p.postsUsed || 0}/{p.posts || 1}</span>
                    </td>
                    <td className="px-4 py-3.5"><Badge tone={tone} size="md">{STATUS_LABEL[p.status] || p.status}</Badge></td>
                    <td className="px-4 py-3.5 text-xs text-ink/45">{formatDate(p.createdAt)}</td>
                    <td className="px-4 py-3.5">
                      <Eye className={cn("h-4 w-4 transition-colors", isOpen ? "text-brand-green-700" : "text-ink/30 group-hover:text-ink/60")} aria-hidden="true" />
                    </td>
                  </tr>
                  {isOpen && (
                    <tr>
                      <td colSpan={9} className="bg-cream/20 px-4 py-0">
                        <div className="py-4">
                          <div className="grid gap-3 sm:grid-cols-3">
                            <div className="rounded-xl bg-white p-4 ring-1 ring-ink/5">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-ink/35">User ID</p>
                              <p className="mt-1 font-mono text-sm font-bold text-brand-green-800">{userId}</p>
                            </div>
                            <div className="rounded-xl bg-white p-4 ring-1 ring-ink/5">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-ink/35">Full Reference</p>
                              <p className="mt-1 font-mono text-sm font-bold text-ink">{p.refId}</p>
                            </div>
                            <div className="rounded-xl bg-white p-4 ring-1 ring-ink/5">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-ink/35">Ordered</p>
                              <p className="mt-1 text-sm font-bold text-ink">{new Date(p.createdAt).toLocaleString()}</p>
                            </div>
                            {p.adminNote && (
                              <div className="rounded-xl bg-white p-4 ring-1 ring-ink/5 sm:col-span-3">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-ink/35">Admin Note</p>
                                <p className="mt-1 text-sm text-ink/70">{p.adminNote}</p>
                              </div>
                            )}
                            {p.rejectionReason && (
                              <div className="rounded-xl bg-red-50 p-4 ring-1 ring-red-200 sm:col-span-3">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-red-600">Rejection Reason</p>
                                <p className="mt-1 text-sm text-red-700">{p.rejectionReason}</p>
                              </div>
                            )}
                          </div>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <button onClick={(e) => { e.stopPropagation(); copyReceipt(p); }} className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-cream/80 px-3 py-1.5 text-xs font-bold text-ink/60 transition-colors hover:bg-cream hover:text-ink">
                              <Copy className="h-3 w-3" /> Copy Receipt
                            </button>
                            <button onClick={(e) => { e.stopPropagation(); downloadText(`uae-deals-receipt-${p.refId}.txt`, buildReceipt(p, userId)); }} className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-cream/80 px-3 py-1.5 text-xs font-bold text-ink/60 transition-colors hover:bg-cream hover:text-ink">
                              <Download className="h-3 w-3" /> Download Receipt
                            </button>
                            {p.status === "Approved" && (
                              <Link to={"/submit-ad?vertical=" + p.vertical} onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-1.5 rounded-lg bg-brand-green-700 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-brand-green-800">
                                <Send className="h-3 w-3" /> Submit Ad
                              </Link>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SubmissionsTable({ submissions }) {
  const [expanded, setExpanded] = useState(null);

  if (submissions.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-ink/15 bg-white p-12 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ink/5 text-ink/25">
          <FileText className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-display text-lg font-extrabold text-ink">No Submissions Yet</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-ink/50">Submit your first ad once your package is approved.</p>
        <Button to="/advertising" variant="primary" size="sm" className="mt-5">Browse Packages</Button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/8 bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b border-ink/8 bg-cream/50">
              {["Reference", "Ad Title", "Category", "Delivery", "Communities", "Status", "Date", ""].map((h) => (
                <th key={h} className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-ink/40">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/6">
            {submissions.map((s) => {
              const tone = STATUS_TONE[s.status] || "gray";
              const isOpen = expanded === s.id;
              const communities = s.targetCommunities || [];
              return (
                <React.Fragment key={s.id}>
                  <tr className="group cursor-pointer hover:bg-cream/30" onClick={() => setExpanded(isOpen ? null : s.id)}>
                    <td className="px-4 py-3.5">
                      <span className="font-mono text-xs font-bold text-brand-green-800">{s.refId}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="font-semibold text-ink">{s.formData?.title || "Untitled ad"}</span>
                    </td>
                    <td className="px-4 py-3.5 text-ink/60">{s.category}{s.listingType ? ` · ${s.listingType}` : ""}</td>
                    <td className="px-4 py-3.5">
                      <Badge tone={s.deliveryMethod === "whatsapp" ? "green" : "blue"} size="md">
                        {s.deliveryMethod === "whatsapp" ? <MessageCircle className="h-3 w-3" /> : <Mail className="h-3 w-3" />}
                        {s.deliveryMethod}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs font-semibold text-ink/50">{communities.length > 0 ? `${communities.length} selected` : "—"}</span>
                    </td>
                    <td className="px-4 py-3.5"><Badge tone={tone} size="md">{s.status}</Badge></td>
                    <td className="px-4 py-3.5 text-xs text-ink/45">{formatDate(s.createdAt)}</td>
                    <td className="px-4 py-3.5">
                      <Eye className={cn("h-4 w-4 transition-colors", isOpen ? "text-brand-green-700" : "text-ink/30 group-hover:text-ink/60")} aria-hidden="true" />
                    </td>
                  </tr>
                  {isOpen && (
                    <tr>
                      <td colSpan={8} className="bg-cream/20 px-4 py-0">
                        <div className="py-4 space-y-3">
                          <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-xl bg-white p-4 ring-1 ring-ink/5">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-ink/35">Package</p>
                              <p className="mt-1 text-sm font-bold text-ink">{s.packageId || "None"}</p>
                            </div>
                            <div className="rounded-xl bg-white p-4 ring-1 ring-ink/5">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-ink/35">Seller Type</p>
                              <p className="mt-1 text-sm font-bold text-ink capitalize">{s.sellerType || "—"}</p>
                            </div>
                          </div>
                          {communities.length > 0 && (
                            <div className="rounded-xl bg-white p-4 ring-1 ring-ink/5">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-ink/35">Target Communities</p>
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {communities.map((c) => (
                                  <span key={c} className="rounded-md bg-brand-green-50 px-2 py-0.5 text-[11px] font-bold text-brand-green-800">{c}</span>
                                ))}
                              </div>
                            </div>
                          )}
                          {s.formData && (
                            <div className="rounded-xl bg-white p-4 ring-1 ring-ink/5">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-ink/35">Ad Details</p>
                              <dl className="mt-2 grid gap-1.5 sm:grid-cols-2">
                                {Object.entries(s.formData).map(([k, v]) => v && k !== "category" && k !== "listingType" ? (
                                  <div key={k} className="flex justify-between gap-3 text-xs">
                                    <dt className="text-ink/45 capitalize">{k.replace(/([A-Z])/g, " $1")}</dt>
                                    <dd className="text-right font-semibold text-ink">{String(v)}</dd>
                                  </div>
                                ) : null)}
                              </dl>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function MyPackagesPage() {
  usePageMeta({ title: "My Dashboard | UAE Deals", description: "View your advertising packages, orders, submissions, and account details." });
  useStore();
  const toast = useToast();
  const purchases = PaymentService.list();
  const submissions = SubmissionService.list();
  const [tab, setTab] = useState("orders");
  const productActive = PaymentService.activePackage("general");
  const reActive = PaymentService.activePackage("real-estate");
  const userId = getUserId();

  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, []);

  const totalSpent = purchases.filter((p) => p.status === "Approved").reduce((sum, p) => sum + (Number(p.price) || 0), 0);
  const pendingOrders = purchases.filter((p) => p.status === "Pending").length;
  const activePackages = [productActive, reActive].filter(Boolean).length;
  const publishedAds = submissions.filter((s) => s.status === "Published" || s.status === "Approved").length;

  return (
    <>
      <PageHero
        eyebrow="My Account"
        title="Your Dashboard"
        description="Everything about your UAE Deals advertising — packages, orders, submissions, and receipts."
      />

      <section className="bg-cream py-10 sm:py-14">
        <div className="shell">
          {/* Profile Header */}
          <div className="mx-auto mb-8 max-w-5xl overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-lift">
            <div className="relative h-28 bg-gradient-to-r from-brand-green-700 via-brand-green-800 to-brand-black sm:h-32">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDJ2LTJoMzR6TTIgMTFoMjZ2MkgxVjExem0wIDh2MmgzNHYtMkgyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
            </div>
            <div className="relative px-6 pb-6 sm:px-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-end gap-4 -mt-10">
                  <span className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-uae-green-gradient text-3xl font-extrabold text-white shadow-lift">
                    <User className="h-10 w-10" />
                  </span>
                  <div className="pb-1">
                    <h2 className="font-display text-xl font-extrabold text-ink">UAE Deals Member</h2>
                    <p className="flex items-center gap-1.5 text-xs text-ink/45">
                      <Calendar className="h-3 w-3" /> Member since {new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-cream/70 px-4 py-2.5 ring-1 ring-ink/5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-ink/35">User ID</p>
                    <p className="flex items-center gap-2 font-mono text-sm font-bold text-brand-green-800">{userId}
                      <button onClick={async () => { const ok = await copyText(userId); toast[ok ? "success" : "error"](ok ? "Copied!" : "Failed"); }} className="cursor-pointer rounded-md p-1 text-ink/30 hover:bg-ink/5 hover:text-ink" aria-label="Copy User ID">
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="mx-auto mb-8 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard icon={CreditCard} label="Total Orders" value={purchases.length} sub={`${pendingOrders} pending verification`} tone="blue" />
            <StatCard icon={Package} label="Active Packages" value={activePackages} sub={`${[productActive, reActive].filter(Boolean).map((a) => a.pkg.name).join(", ") || "None"}`} tone="green" />
            <StatCard icon={FileText} label="Ads Submitted" value={submissions.length} sub={`${publishedAds} published`} tone="amber" />
            <StatCard icon={BarChart3} label="Total Spent" value={`$${totalSpent.toFixed(2)}`} sub="Approved orders only" tone="ink" />
          </div>

          {/* Active Packages Summary */}
          <div className="mx-auto mb-8 max-w-5xl grid gap-4 sm:grid-cols-2">
            {[{ vertical: "general", active: productActive }, { vertical: "real-estate", active: reActive }].map(({ vertical: vt, active }) => {
              const isRE = vt === "real-estate";
              const v = VERT[vt];
              const VertIcon = v.icon;
              const mySubs = submissions.filter((s) => (s.listingType ? "real-estate" : "general") === vt);
              return (
                <div key={vt} className={cn("relative overflow-hidden rounded-2xl bg-white p-5 shadow-soft ring-1 ring-inset", isRE ? "ring-brand-red-200" : "ring-brand-green-200")}>
                  <div className={cn("absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-5", isRE ? "bg-brand-red-600" : "bg-brand-green-700")} />
                  <div className="flex items-center gap-3">
                    <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl text-white", isRE ? "bg-uae-red-gradient" : "bg-uae-green-gradient")}>
                      <VertIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-ink/35">{v.label}</p>
                      {active ? <p className="font-display text-base font-extrabold text-ink">{active.pkg.name}</p> : <p className="text-sm text-ink/40">No active package</p>}
                    </div>
                  </div>
                  {active ? (
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {[
                        { k: "Posts Left", v: Math.max(0, (active.pkg.posts || 0) - (active.purchase.postsUsed || 0)), color: isRE ? "text-brand-red-600" : "text-brand-green-700" },
                        { k: "Validity", v: active.pkg.validityDays + "d", color: "text-ink" },
                        { k: "Communities", v: active.pkg.communityLimit === 0 ? "All" : active.pkg.communityLimit, color: "text-ink" },
                      ].map((s) => (
                        <div key={s.k} className="rounded-lg bg-cream/50 p-2 text-center">
                          <p className="text-[9px] font-bold uppercase tracking-wider text-ink/30">{s.k}</p>
                          <p className={cn("font-display text-lg font-extrabold", s.color)}>{s.v}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <Button to={isRE ? "/real-estate/advertise" : "/product-advertise"} variant={isRE ? "red" : "primary"} size="sm" className="mt-3 w-full">
                      <ShoppingBag className="h-3.5 w-3.5" /> Get Package
                    </Button>
                  )}
                  {active && (
                    <Button to={"/submit-ad?vertical=" + vt} variant={isRE ? "red" : "primary"} size="sm" className="mt-3 w-full">
                      <FileText className="h-3.5 w-3.5" /> Submit Ad
                    </Button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Tabs + Tables */}
          <div className="mx-auto max-w-5xl">
            <div className="mb-4 flex gap-1 overflow-x-auto rounded-xl bg-white p-1 ring-1 ring-ink/8 no-scrollbar">
              {[
                { id: "orders", label: "Orders & Payments", icon: CreditCard, n: purchases.length },
                { id: "submissions", label: "Submitted Ads", icon: FileText, n: submissions.length },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-bold transition-all",
                    tab === t.id ? "bg-brand-green-700 text-white shadow-sm" : "text-ink/50 hover:bg-cream/50 hover:text-ink"
                  )}
                >
                  <t.icon className="h-4 w-4" />
                  {t.label}
                  <span className={cn("rounded-full px-1.5 py-0.5 text-[10px] font-bold", tab === t.id ? "bg-white/20" : "bg-ink/5")}>{t.n}</span>
                </button>
              ))}
            </div>

            {tab === "orders" && <OrdersTable purchases={purchases} userId={userId} />}
            {tab === "submissions" && <SubmissionsTable submissions={submissions} />}
          </div>
        </div>
      </section>
    </>
  );
}
