import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, Check, Copy, Download, ImagePlus, Info,
  Mail, MessageCircle, ShieldCheck, Trash2, MoveUp, MoveDown, Send,
  ShoppingBag, Layers, Zap, CalendarClock, Users, Building2, Tag,
} from "lucide-react";
import PageHero from "../components/ui/PageHero";
import AdPreview from "../components/ui/AdPreview";
import { Field, Input, Select, Textarea } from "../components/ui/Field";
import Button from "../components/ui/Button";
import { useToast } from "../components/ui/Toast";
import { data } from "../lib/data";
import { SubmissionService, WhatsAppService, EmailService, AnalyticsService, PaymentService } from "../lib/services";
import { buildAdTemplate, buildEmailSubject, getFieldsForCategory } from "../lib/template";
import { fileToDataUrl, copyText, downloadText, cn, uid } from "../lib/utils";
import { usePageMeta } from "../lib/seo";

const STEPS = ["Package & Seller", "Advertisement", "Photos", "Target Audience", "Preview & Submit"];
const MAX_IMAGES = 8;

export default function SubmitAdPage() {
  usePageMeta({
    title: "Submit an Ad | UAE Deals",
    description: "Submit your advertisement to UAE Deals. Use your active package, describe your offer, and send the finished ad to the admin for review.",
    noindex: false,
  });

  const [params] = useSearchParams();
  const toast = useToast();
  const packages = data.getPackages();
  const sellerTypes = data.getSellerTypes();
  const re = data.getRealEstate();

  const presetVertical = params.get("vertical") || (params.get("package")?.startsWith("re-") ? "real-estate" : "general");
  const verticalLocked = Boolean(params.get("vertical")) || Boolean(params.get("package"));

  const [step, setStep] = useState(0);
  const [vertical, setVertical] = useState(presetVertical);
  const [sellerType, setSellerType] = useState("");
  const [category, setCategory] = useState("");
  const [listingType, setListingType] = useState("");
  const [form, setForm] = useState({});
  const [images, setImages] = useState([]);
  const [delivery, setDelivery] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [delivered, setDelivered] = useState(false);
  const [selectedCommunities, setSelectedCommunities] = useState([]);
  const fileRef = useRef(null);

  // Active package = most recent APPROVED purchase with remaining posts.
  const active = PaymentService.activePackage(vertical);
  const activePkg = active?.pkg || null;
  const remaining = active ? Math.max(0, (active.pkg.posts || 0) - (active.purchase.postsUsed || 0)) : 0;

  useEffect(() => {
    AnalyticsService.track("post_ad_start", { vertical, packageId: activePkg?.id || null });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sellerTypeLabel = useMemo(() => {
    const list = vertical === "real-estate" ? re.sellerTypes : sellerTypes;
    return list.find((s) => s.id === sellerType)?.label || "";
  }, [vertical, sellerType, re.sellerTypes, sellerTypes]);

  const fields = getFieldsForCategory(category || "Other");
  const adText = useMemo(
    () =>
      buildAdTemplate({
        formData: { ...form, category, listingType },
        images,
        sellerTypeLabel,
        premium: Boolean(activePkg),
      }),
    [form, category, listingType, images, sellerTypeLabel, activePkg]
  );

  // Eligible communities for the current category (limited by the active package).
  const eligibleCommunities = useMemo(() => {
    let pool;
    if (vertical === "real-estate") {
      pool = listingType ? re.communities.filter((g) => g.category === listingType) : re.communities;
    } else {
      const cat = data.getCategories().find((c) => c.name === category);
      pool = data.getGroups().filter((g) => g.category === (cat?.filter || category));
    }
    const limit = activePkg?.communityLimit || 0;
    return limit > 0 ? pool.slice(0, limit) : pool;
  }, [vertical, category, listingType, re.communities, activePkg]);

  // Auto-detect relevant communities when category or title changes
  useEffect(() => {
    if (!eligibleCommunities.length) { setSelectedCommunities([]); return; }
    const limit = activePkg?.communityLimit || eligibleCommunities.length;
    const titleLower = (form.title || "").toLowerCase();
    const descLower = (form.description || "").toLowerCase();
    const scored = eligibleCommunities.map((g) => {
      let score = 0;
      const nameLower = g.name.toLowerCase();
      const catLower = (g.category || "").toLowerCase();
      const descGLower = (g.description || "").toLowerCase();
      if (catLower === (category || "").toLowerCase()) score += 3;
      if (nameLower.includes(category?.toLowerCase() || "")) score += 2;
      if (titleLower && nameLower.split(/\s+/).some((w) => w.length > 3 && titleLower.includes(w))) score += 4;
      if (titleLower && descGLower.split(/\s+/).some((w) => w.length > 4 && titleLower.includes(w))) score += 2;
      if (descLower && nameLower.split(/\s+/).some((w) => w.length > 4 && descLower.includes(w))) score += 1;
      if (g.featured) score += 1;
      return { g, score };
    });
    scored.sort((a, b) => b.score - a.score);
    const auto = scored.filter((s) => s.score > 0).slice(0, limit).map((s) => s.g.id);
    if (auto.length === 0) auto.push(...eligibleCommunities.slice(0, Math.min(limit, 3)).map((g) => g.id));
    setSelectedCommunities(auto.slice(0, limit));
  }, [category, form.title, form.description, eligibleCommunities.length, activePkg]);

  const toggleCommunity = (id) => {
    const limit = activePkg?.communityLimit || eligibleCommunities.length;
    setSelectedCommunities((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= limit) return prev;
      return [...prev, id];
    });
  };

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  // Seller type -------------------------------------------------------------
  const selectSellerType = (st) => {
    AnalyticsService.track("seller_type_select", { sellerType: st, vertical });
    setSellerType(st);
  };

  const switchVertical = (v) => {
    setVertical(v);
    setSellerType("");
    setCategory(v === "real-estate" ? "Real Estate" : "");
    setListingType("");
  };

  // Category ----------------------------------------------------------------
  const selectCategory = (cat) => {
    AnalyticsService.track("category_filter", { category: cat, page: "submit-ad" });
    setCategory(cat);
  };

  // Images ------------------------------------------------------------------
  const onFiles = async (files) => {
    const list = [...files].filter((f) => /^image\/(jpeg|png|webp)$/.test(f.type));
    if (files.length && list.length !== files.length) {
      toast.info("Only JPG, PNG or WebP images are supported.");
    }
    const accepted = Math.min(list.length, MAX_IMAGES - images.length);
    const selected = list.slice(0, accepted);
    if (selected.length < list.length && images.length + selected.length >= MAX_IMAGES) {
      toast.error(`You can attach up to ${MAX_IMAGES} images.`);
    }
    const next = [...images];
    for (const f of selected) {
      try {
        const dataUrl = await fileToDataUrl(f);
        next.push({ id: uid("img"), name: f.name, dataUrl });
      } catch {
        toast.error(`Could not read "${f.name}".`);
      }
    }
    setImages(next);
    if (fileRef.current) fileRef.current.value = "";
  };

  const moveImage = (idx, dir) => {
    setImages((arr) => {
      const next = [...arr];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return arr;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const removeImage = (idx) => setImages((arr) => arr.filter((_, i) => i !== idx));

  // Validation ---------------------------------------------------------------
  const validateStep = (s) => {
    const e = {};
    if (s === 0) {
      if (!active) e.package = "You need an active package to continue.";
      if (!sellerType) e.sellerType = "Select your seller type.";
      if (!form.contactName?.trim()) e.contactName = "Add a contact name.";
      if (!form.contactPhone?.trim() && !form.contactEmail?.trim())
        e.contactPhone = "Add a phone/WhatsApp or email so buyers can reach you.";
    }
    if (s === 1) {
      if (!category) e.category = "Choose a category.";
      if (!form.title?.trim()) e.title = "Give your ad a title.";
      if (!form.price?.trim()) e.price = "Add a price.";
      if (!form.location?.trim()) e.location = "Add a location (e.g. Dubai, Abu Dhabi).";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validateStep(step)) {
      toast.error("Please fix the highlighted fields to continue.");
      return;
    }
    if (step === 1) AnalyticsService.track("post_ad_details_complete", { category });
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  // Submit -------------------------------------------------------------------
  const submit = () => {
    if (!delivery) {
      toast.error("Choose how you want to send your ad — WhatsApp or email.");
      return;
    }
    setSubmitting(true);
    AnalyticsService.track("post_ad_submit", { category, delivery });
    const sub = SubmissionService.create({
      sellerType,
      packageId: activePkg?.id || null,
      category,
      listingType,
      formData: { ...form, category, listingType },
      images: images.map((i) => i.dataUrl),
      deliveryMethod: delivery,
      targetCommunities: selectedCommunities,
    });
    if (active) PaymentService.consumePost(active.purchase.id);
    setSubmission(sub);
    setSubmitting(false);
    setStep(4);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sendNow = () => {
    if (!submission) return;
    const dest = data.getDestinations();
    if (delivery === "whatsapp") {
      const url = WhatsAppService.build(dest.whatsapp, WhatsAppService.adminMessage(submission));
      window.open(url, "_blank", "noopener,noreferrer");
      AnalyticsService.track("whatsapp_cta_click", { context: "submission", ref: submission.refId });
    } else {
      const url = EmailService.mailto(
        dest.email,
        buildEmailSubject(submission),
        EmailService.template(submission)
      );
      window.open(url, "_blank", "noopener,noreferrer");
      AnalyticsService.track("contact_click", { context: "submission", ref: submission.refId });
    }
    setDelivered(true);
  };

  const copyAd = async () => {
    const ok = await copyText(adText);
    toast[ok ? "success" : "error"](ok ? "Ad text copied to clipboard." : "Could not copy automatically.");
  };

  const downloadAd = () => downloadText(`uae-deals-ad-${submission?.refId || "draft"}.txt`, adText);

  // Render helpers -----------------------------------------------------------
  const stepHeader = (title, sub) => (
    <div className="mb-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-green-700">
        Step {step + 1} of {STEPS.length}
      </p>
      <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{title}</h2>
      {sub && <p className="mt-2 text-sm leading-relaxed text-ink/60">{sub}</p>}
    </div>
  );

  // No active package → gate screen ------------------------------------------
  if (!active) {
    return (
      <>
        <PageHero
          eyebrow="Submit an Ad"
          title="Post Your Ad in a Few Steps"
          description="Your ad is powered by an active package. Choose a promotion package first, then come back here to submit your ad."
        />
        <section className="bg-cream py-16 sm:py-20">
          <div className="shell">
            <div className="mx-auto max-w-2xl rounded-[32px] border border-ink/8 bg-white p-8 text-center shadow-soft sm:p-12">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-uae-green-gradient text-white shadow-glowGreen">
                <ShoppingBag className="h-8 w-8" aria-hidden="true" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Choose a Promotion Package First
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/60">
                You need an approved package to publish ads. Every package comes with a set number of ad
                posts, community coverage and validity — all under $10.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button to="/product-advertise" variant="primary" size="lg">
                  <Tag className="h-4 w-4" aria-hidden="true" />
                  Product Advertising
                  <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                </Button>
                <Button to="/real-estate/advertise" variant="red" size="lg">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  Real Estate Advertising
                  <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                </Button>
              </div>
              <p className="mt-6 flex items-start justify-center gap-2 text-xs leading-relaxed text-ink/45">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Already paid? If you completed a payment, the admin verifies it manually before your package becomes active.
                Check your orders at <Link to="/my-packages" className="font-bold text-brand-green-700 hover:underline">My Packages</Link>.
              </p>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Submit an Ad"
        title="Post Your Ad in a Few Steps"
        description="Use your active package, describe your offer, attach photos, then send the finished ad to the admin for review — via WhatsApp or email."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="shell">
          {/* Active package banner */}
          {activePkg && (
            <div className="mx-auto mb-10 max-w-3xl">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-brand-green-700/25 bg-brand-green-50/70 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-uae-green-gradient text-white shadow-glowGreen">
                    <Zap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-extrabold text-ink">
                      Active Package — {activePkg.name}
                    </p>
                    <p className="text-xs text-ink/55">
                      {remaining} ad post{remaining === 1 ? "" : "s"} remaining · valid{" "}
                      {activePkg.validityDays} days · {activePkg.categoryCoverage || "category coverage"}
                    </p>
                  </div>
                </div>
                <Button to="/advertising" variant="ghost" size="sm">Manage packages</Button>
              </div>
            </div>
          )}

          {/* Step indicator */}
          <div className="mx-auto mb-12 max-w-3xl">
            <ol className="flex items-center justify-between gap-2" aria-label="Progress">
              {STEPS.map((label, i) => {
                const done = i < step;
                const current = i === step;
                return (
                  <li key={label} className="flex flex-1 flex-col items-center gap-2">
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-all",
                        done && "bg-uae-green-gradient text-white",
                        current && "bg-brand-green-700 text-white ring-4 ring-brand-green-700/15",
                        !done && !current && "bg-ink/8 text-ink/40"
                      )}
                    >
                      {done ? <Check className="h-4 w-4" aria-hidden="true" /> : i + 1}
                    </span>
                    <span className={cn("hidden text-center text-[11px] font-bold sm:block", current ? "text-brand-green-800" : "text-ink/40")}>
                      {label}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.85fr]">
            {/* Form column */}
            <div className="min-w-0">
              {/* STEP 0 — package & seller */}
              {step === 0 && (
                <div className="rounded-[32px] border border-ink/8 bg-white p-6 shadow-soft sm:p-8">
                  {stepHeader("Package & Seller", "Your active package is applied automatically. Tell us who you are and how buyers reach you.")}

                  {!verticalLocked && (
                    <div className="flex gap-2 rounded-2xl bg-ink/5 p-1">
                      {[
                        { id: "general", label: "General" },
                        { id: "real-estate", label: "Real Estate" },
                      ].map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => switchVertical(v.id)}
                          className={cn(
                            "flex-1 cursor-pointer rounded-xl px-4 py-2.5 text-sm font-bold transition-all",
                            vertical === v.id ? "bg-white text-ink shadow-soft" : "text-ink/50 hover:text-ink"
                          )}
                        >
                          {v.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 rounded-2xl border border-brand-green-700/25 bg-brand-green-50/60 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="flex items-center gap-2 text-sm font-bold text-ink">
                        <Zap className="h-4 w-4 text-brand-green-700" aria-hidden="true" />
                        {activePkg.name}
                        <span className="rounded-full bg-brand-green-700/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-green-800">Active</span>
                      </p>
                      <span className="text-xs font-semibold text-brand-green-800">{remaining} post{remaining === 1 ? "" : "s"} left</span>
                    </div>
                    <div className="mt-3 grid gap-2 text-xs text-ink/60 sm:grid-cols-3">
                      <span className="flex items-center gap-1.5"><Layers className="h-3.5 w-3.5 text-brand-green-700" aria-hidden="true" /> {activePkg.posts} ad posts</span>
                      <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-brand-green-700" aria-hidden="true" /> {activePkg.communityLimit ? `Up to ${activePkg.communityLimit} communities` : "All relevant communities"}</span>
                      <span className="flex items-center gap-1.5"><CalendarClock className="h-3.5 w-3.5 text-brand-green-700" aria-hidden="true" /> {activePkg.validityDays} days</span>
                    </div>
                  </div>

                  <p className="mt-6 text-[13px] font-bold uppercase tracking-wider text-ink/45">Seller type</p>
                  <p className="mt-1 text-xs text-ink/50">Used to label your ad. It does not change your package or payment.</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {(vertical === "real-estate" ? re.sellerTypes : sellerTypes).map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => selectSellerType(st.id)}
                        className={cn(
                          "cursor-pointer rounded-2xl border p-4 text-left transition-all",
                          sellerType === st.id
                            ? "border-brand-green-700/40 bg-brand-green-50/60 ring-2 ring-brand-green-700/10"
                            : "border-ink/8 bg-white hover:border-brand-green-700/25"
                        )}
                      >
                        <span className="block text-sm font-bold text-ink">{st.label}</span>
                        <span className="mt-1 block text-xs text-ink/55">{st.description}</span>
                        {st.suggestedPackage && (
                          <span className="mt-2 inline-block rounded-full bg-ink/[0.05] px-2 py-0.5 text-[10px] font-semibold text-ink/50">
                            Usually matched with {data.getPackageById(st.suggestedPackage)?.name || data.getRealEstatePackage(st.suggestedPackage)?.name}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                  {errors.sellerType && <p className="mt-2 text-xs font-semibold text-brand-red-600">{errors.sellerType}</p>}

                  <div className="mt-6 rounded-2xl border border-ink/8 bg-cream/50 p-5">
                    <p className="text-[13px] font-bold uppercase tracking-wider text-ink/45">Seller contact</p>
                    <p className="mt-1 text-xs text-ink/50">Buyers contact you directly on WhatsApp — the community never charges a commission.</p>
                    <div className="mt-4 grid gap-5 sm:grid-cols-2">
                      <Field label="Name" error={errors.contactName}>
                        <Input value={form.contactName || ""} onChange={(e) => set("contactName", e.target.value)} placeholder="Your name" invalid={Boolean(errors.contactName)} />
                      </Field>
                      <Field label="Phone / WhatsApp" error={errors.contactPhone}>
                        <Input value={form.contactPhone || ""} onChange={(e) => set("contactPhone", e.target.value)} placeholder="+971 5X XXX XXXX" invalid={Boolean(errors.contactPhone)} />
                      </Field>
                      <Field label="Email (optional)" className="sm:col-span-2">
                        <Input type="email" value={form.contactEmail || ""} onChange={(e) => set("contactEmail", e.target.value)} placeholder="you@example.com" />
                      </Field>
                    </div>
                    <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink/50">
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green-700" aria-hidden="true" />
                      UAE Deals does not display member numbers publicly on this website and never asks for payment through these communities.
                    </p>
                  </div>

                  <div className="mt-8 flex justify-end">
                    <Button onClick={next} variant="primary" size="lg">
                      Continue
                      <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 1 — advertisement */}
              {step === 1 && (
                <div className="rounded-[32px] border border-ink/8 bg-white p-6 shadow-soft sm:p-8">
                  {stepHeader("Advertisement", "Where does your offer belong, and what's your offer?")}

                  {vertical === "real-estate" ? (
                    <>
                      <Field label="Category">
                        <input
                          value="Real Estate"
                          disabled
                          className="w-full rounded-2xl border border-ink/10 bg-cream/60 px-4 py-3 text-sm font-medium text-ink/70"
                        />
                      </Field>
                      <div className="mt-5">
                        <Field label="Listing type" error={errors.listingType}>
                          <div className="grid gap-2.5 sm:grid-cols-2">
                            {re.listingTypes.map((lt) => (
                              <button
                                key={lt.id}
                                type="button"
                                onClick={() => {
                                  AnalyticsService.track("real_estate_filter", { type: lt.id, page: "submit-ad" });
                                  setListingType(lt.label);
                                }}
                                className={cn(
                                  "flex cursor-pointer items-center gap-2.5 rounded-2xl border p-3.5 text-left transition-all",
                                  listingType === lt.label
                                    ? "border-brand-green-700/40 bg-brand-green-50/60 ring-2 ring-brand-green-700/10"
                                    : "border-ink/8 bg-white hover:border-brand-green-700/25"
                                )}
                              >
                                <lt.icon className="h-4.5 w-4.5 text-brand-green-700" aria-hidden="true" />
                                <span className="text-sm font-bold text-ink">{lt.label}</span>
                              </button>
                            ))}
                          </div>
                        </Field>
                      </div>
                    </>
                  ) : (
                    <Field label="Category" error={errors.category}>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {data.getCategories().filter((c) => c.id !== "real-estate").map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => selectCategory(c.name)}
                            className={cn(
                              "flex cursor-pointer items-center justify-between gap-2 rounded-2xl border px-4 py-3.5 text-left transition-all",
                              category === c.name
                                ? "border-brand-green-700/40 bg-brand-green-50/60 ring-2 ring-brand-green-700/10"
                                : "border-ink/8 bg-white hover:border-brand-green-700/25"
                            )}
                          >
                            <span className="text-sm font-bold text-ink">{c.name}</span>
                            {category === c.name && <Check className="h-4 w-4 text-brand-green-700" aria-hidden="true" />}
                          </button>
                        ))}
                      </div>
                    </Field>
                  )}

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <Field label="Ad title" error={errors.title} className="sm:col-span-2">
                      <Input
                        value={form.title || ""}
                        onChange={(e) => set("title", e.target.value)}
                        placeholder="e.g. iPhone 14 128GB — like new"
                        invalid={Boolean(errors.title)}
                      />
                    </Field>
                    <Field label="Price" error={errors.price}>
                      <Input
                        value={form.price || ""}
                        onChange={(e) => set("price", e.target.value)}
                        placeholder="e.g. 1450"
                        invalid={Boolean(errors.price)}
                      />
                    </Field>
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Currency">
                        <Select value={form.currency || "AED"} onChange={(e) => set("currency", e.target.value)}>
                          <option>AED</option>
                          <option>USD</option>
                          <option>SAR</option>
                          <option>Other</option>
                        </Select>
                      </Field>
                      <Field label="Was (optional)">
                        <Input value={form.oldPrice || ""} onChange={(e) => set("oldPrice", e.target.value)} placeholder="e.g. 1600" />
                      </Field>
                    </div>
                    <Field label="Location" error={errors.location} className="sm:col-span-2">
                      <Input
                        value={form.location || ""}
                        onChange={(e) => set("location", e.target.value)}
                        placeholder="e.g. Dubai Marina, Dubai"
                        invalid={Boolean(errors.location)}
                      />
                    </Field>
                    <Field label="Special offer (optional)" className="sm:col-span-2">
                      <Input value={form.offer || ""} onChange={(e) => set("offer", e.target.value)} placeholder="e.g. Free delivery in Dubai this week" />
                    </Field>
                  </div>

                  {category && (
                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                      {fields.map((fld) => (
                        <Field key={fld.name} label={fld.label}>
                          {fld.type === "select" ? (
                            <Select value={form[fld.name] || ""} onChange={(e) => set(fld.name, e.target.value)}>
                              <option value="">Select…</option>
                              {fld.options.map((o) => (
                                <option key={o} value={o}>{o}</option>
                              ))}
                            </Select>
                          ) : (
                            <Input value={form[fld.name] || ""} onChange={(e) => set(fld.name, e.target.value)} placeholder={fld.label} />
                          )}
                        </Field>
                      ))}
                    </div>
                  )}

                  <div className="mt-7 space-y-5">
                    <Field label="Description" hint="A few clear sentences help buyers understand your offer.">
                      <Textarea
                        value={form.description || ""}
                        onChange={(e) => set("description", e.target.value)}
                        placeholder="Condition, why you're selling, what's included…"
                      />
                    </Field>
                    <Field label="Key features (one per line, optional)">
                      <Textarea
                        value={form.features || ""}
                        onChange={(e) => set("features", e.target.value)}
                        placeholder={"Original box\nInvoice\nFull warranty"}
                      />
                    </Field>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <Button onClick={back} variant="outline">Back</Button>
                    <Button onClick={next} variant="primary" size="lg">
                      Continue
                      <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 2 — photos */}
              {step === 2 && (
                <div className="rounded-[32px] border border-ink/8 bg-white p-6 shadow-soft sm:p-8">
                  {stepHeader("Photos", "Photos are optional but strongly recommended — ads with photos get more attention. The first photo is the cover.")}

                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    className="hidden"
                    onChange={(e) => onFiles(e.target.files)}
                  />
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="flex w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-ink/15 bg-cream/50 px-6 py-12 text-center transition-all hover:border-brand-green-700/40 hover:bg-brand-green-50/40"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-uae-green-gradient text-white shadow-glowGreen">
                      <ImagePlus className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="font-display text-base font-bold text-ink">Add photos</span>
                    <span className="text-xs text-ink/50">JPG, PNG or WebP · up to {MAX_IMAGES} · resized automatically</span>
                  </button>

                  {images.length > 0 && (
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {images.map((img, idx) => (
                        <div key={img.id} className="group relative overflow-hidden rounded-2xl border border-ink/8 bg-ink/5">
                          <img src={img.dataUrl} alt={img.name} className="aspect-[4/3] w-full object-cover" />
                          <span className="absolute left-2 top-2 rounded-full bg-ink/70 px-2.5 py-1 text-[11px] font-bold text-white">
                            {idx + 1}
                            {idx === 0 && " · Cover"}
                          </span>
                          <div className="absolute inset-0 flex items-center justify-center gap-2 bg-ink/50 opacity-0 transition-opacity group-hover:opacity-100">
                            <button
                              type="button"
                              onClick={() => moveImage(idx, -1)}
                              disabled={idx === 0}
                              aria-label="Move photo earlier"
                              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-ink disabled:opacity-40"
                            >
                              <MoveUp className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveImage(idx, 1)}
                              disabled={idx === images.length - 1}
                              aria-label="Move photo later"
                              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-ink disabled:opacity-40"
                            >
                              <MoveDown className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeImage(idx)}
                              aria-label="Remove photo"
                              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-brand-red-600 text-white"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-8 flex items-center justify-between">
                    <Button onClick={back} variant="outline">Back</Button>
                    <Button onClick={next} variant="primary" size="lg">
                      Continue
                      <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 3 — target audience */}
              {step === 3 && (
                <div className="rounded-[32px] border border-ink/8 bg-white p-6 shadow-soft sm:p-8">
                  {stepHeader("Target Audience", "Choose where your ad will be published. Your package defines the community limit.")}

                  <p className="text-[13px] font-bold uppercase tracking-wider text-ink/45">
                    Eligible communities — select up to {activePkg?.communityLimit || eligibleCommunities.length}
                    {selectedCommunities.length > 0 && (
                      <span className="ml-2 text-brand-green-700">({selectedCommunities.length} selected)</span>
                    )}
                  </p>
                  {eligibleCommunities.length ? (
                    <div className="mt-3 grid gap-3">
                      {eligibleCommunities.map((g) => {
                        const checked = selectedCommunities.includes(g.id);
                        const disabled = !checked && selectedCommunities.length >= (activePkg?.communityLimit || eligibleCommunities.length);
                        return (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => toggleCommunity(g.id)}
                            disabled={disabled}
                            className={cn(
                              "flex items-center gap-3 rounded-2xl border p-4 text-left transition-all",
                              checked
                                ? "border-brand-green-700/40 bg-brand-green-50/60 ring-2 ring-brand-green-700/10"
                                : disabled
                                ? "border-ink/8 bg-white opacity-50"
                                : "border-ink/8 bg-white hover:border-brand-green-700/25"
                            )}
                          >
                            <span className={cn(
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                              checked ? "bg-uae-green-gradient text-white" : "bg-brand-green-50 text-brand-green-700"
                            )}>
                              {checked ? <Check className="h-5 w-5" aria-hidden="true" /> : <Users className="h-4.5 w-4.5" aria-hidden="true" />}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-bold text-ink">{g.name}</p>
                              <p className="truncate text-xs text-ink/50">{g.description}</p>
                            </div>
                            <span className="shrink-0 rounded-full bg-ink/[0.05] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink/50">
                              {g.category}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="mt-3 rounded-2xl bg-cream/50 p-4 text-sm text-ink/55">
                      No matching communities yet. {vertical === "real-estate" ? "Choose a listing type in the previous step." : "Choose a category in the previous step."}
                    </p>
                  )}

                  <div className="mt-6 rounded-2xl border border-ink/8 bg-cream/50 p-4">
                    <p className="flex items-start gap-2 text-xs leading-relaxed text-ink/55">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green-700" aria-hidden="true" />
                      Communities are auto-detected from your ad title and category. You can adjust the selection above. Publication happens after the admin reviews and approves your ad.
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <Button onClick={back} variant="outline">Back</Button>
                    <Button onClick={next} variant="primary" size="lg">
                      Review Your Ad
                      <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 4 — preview & submit */}
              {step === 4 && (
                <div className="rounded-[32px] border border-ink/8 bg-white p-6 shadow-soft sm:p-8">
                  {submission ? (
                    <>
                      <div className="rounded-3xl border border-brand-green-700/25 bg-brand-green-50/60 p-6 text-center sm:p-8">
                        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-uae-green-gradient text-white shadow-glowGreen">
                          <Check className="h-7 w-7" aria-hidden="true" />
                        </span>
                        <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink">
                          Ad Received — Awaiting Review
                        </h2>
                        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/65">
                          Your reference is{" "}
                          <span className="rounded-lg bg-white px-2 py-0.5 font-mono font-bold text-brand-green-800">
                            {submission.refId}
                          </span>
                          . Keep it handy — you can mention it when following up.
                        </p>

                        {!delivered ? (
                          <div className="mx-auto mt-7 max-w-md">
                            <p className="text-sm font-bold text-ink">Send your ad to the admin:</p>
                            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                              <button
                                type="button"
                                onClick={sendNow}
                                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3.5 text-sm font-bold text-[#06281A] transition-transform hover:scale-[1.02]"
                              >
                                <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                                Send via WhatsApp
                              </button>
                              <button
                                type="button"
                                onClick={sendNow}
                                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-brand-green-700/30 bg-white px-4 py-3.5 text-sm font-bold text-brand-green-800 transition-colors hover:bg-brand-green-50"
                              >
                                <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                                Send via Email
                              </button>
                            </div>
                            <p className="mt-3 text-xs leading-relaxed text-ink/45">
                              Choose exactly one channel. This opens WhatsApp or your email app with the finished ad pre-filled.
                            </p>
                          </div>
                        ) : (
                          <div className="mx-auto mt-6 max-w-md rounded-2xl border border-brand-green-700/20 bg-white p-5">
                            <p className="flex items-center justify-center gap-2 text-sm font-bold text-brand-green-800">
                              <Check className="h-4 w-4" aria-hidden="true" />
                              Your ad has been sent for review
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-ink/55">
                              If the WhatsApp or email app didn't open, use the buttons below to copy or download your ad text and send it manually.
                            </p>
                            <div className="mt-4 flex justify-center gap-2">
                              <button onClick={copyAd} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/10 px-4 py-2 text-xs font-bold text-ink hover:border-brand-green-700/30">
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Copy text
                              </button>
                              <button onClick={downloadAd} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/10 px-4 py-2 text-xs font-bold text-ink hover:border-brand-green-700/30">
                                <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download .txt
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-8 rounded-2xl border border-ink/8 bg-cream/40 p-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/40">What happens next</p>
                        <ol className="mt-3 space-y-2 text-sm text-ink/65">
                          <li>1. The admin reviews your ad against the community rules.</li>
                          <li>2. If approved, it's published in the relevant category communities.</li>
                          <li>3. Buyers who are interested contact you directly on WhatsApp.</li>
                        </ol>
                        <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-ink/45">
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          Publication depends on the relevant communities and the admin's review queue.
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <Button to="/advertising" variant="outline">Advertise More</Button>
                        <Button to="/groups" variant="ghost">Browse Communities</Button>
                      </div>
                    </>
                  ) : (
                    <>
                      {stepHeader("Preview & Submit", "Check the finished ad below, choose how to send it to the admin, then submit.")}

                      <div className="mb-6 grid gap-3 sm:grid-cols-2">
                        {[
                          { id: "whatsapp", icon: MessageCircle, label: "Send via WhatsApp", desc: "Opens WhatsApp with your ad pre-filled", color: "bg-[#25D366]" },
                          { id: "email", icon: Mail, label: "Send via Email", desc: "Opens your email app with the ad ready", color: "bg-uae-green-gradient" },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setDelivery(opt.id)}
                            className={cn(
                              "flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left transition-all",
                              delivery === opt.id
                                ? "border-brand-green-700/40 bg-brand-green-50/60 ring-2 ring-brand-green-700/10"
                                : "border-ink/8 bg-white hover:border-brand-green-700/25"
                            )}
                          >
                            <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white", opt.color)}>
                              <opt.icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span>
                              <span className="block text-sm font-bold text-ink">{opt.label}</span>
                              <span className="block text-xs text-ink/55">{opt.desc}</span>
                            </span>
                          </button>
                        ))}
                      </div>
                      {!delivery && <p className="mb-4 text-xs font-semibold text-brand-red-600">Choose a delivery method.</p>}

                      <div className="mb-6 flex gap-2">
                        <button onClick={copyAd} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/10 px-4 py-2 text-xs font-bold text-ink hover:border-brand-green-700/30">
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Copy text
                        </button>
                        <button onClick={downloadAd} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/10 px-4 py-2 text-xs font-bold text-ink hover:border-brand-green-700/30">
                          <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download .txt
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        <Button onClick={back} variant="outline">Back</Button>
                        <Button onClick={submit} variant="primary" size="lg" className={submitting ? "opacity-60" : ""}>
                          <Send className="h-4.5 w-4.5" aria-hidden="true" />
                          {submitting ? "Preparing…" : "Submit for Review"}
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Live WhatsApp-style preview column */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-[32px] border border-ink/8 bg-white p-6 shadow-soft sm:p-7">
                <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-ink/40">
                  Live ad preview
                </p>
                <AdPreview
                  formData={{ ...form, category, listingType }}
                  images={images}
                  vertical={vertical}
                  sellerTypeLabel={sellerTypeLabel}
                />
                <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink/45">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Your ad is generated automatically. Only the fields you fill in are included.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}