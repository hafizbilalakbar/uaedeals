import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  Users,
  Flag,
  Megaphone,
  LifeBuoy,
  Send,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Breadcrumb from "../components/ui/Breadcrumb";
import { Field, Input, Select, Textarea } from "../components/ui/Field";
import Button from "../components/ui/Button";
import { useToast } from "../components/ui/Toast";
import { data } from "../lib/data";
import {
  SupportService,
  SUPPORT_CATEGORIES,
  SUPPORT_PROBLEM_TYPES,
  SUPPORT_EMIRATES,
  AnalyticsService,
} from "../lib/services";

const CATEGORY_ICONS = {
  "report-problem": AlertTriangle,
  "account-help": Users,
  "report-ad": Flag,
  "business-advertising": Megaphone,
  general: LifeBuoy,
};

const CATEGORY_DEFAULTS = {
  "report-problem": { problemType: "Website Bug", emirate: "" },
  "account-help": { problemType: "Account Problem", emirate: "" },
  "report-ad": { problemType: "Advertisement Problem", emirate: "" },
  "business-advertising": { problemType: "Other", emirate: "" },
  general: { problemType: "Other", emirate: "Not Applicable" },
};

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.21, 0.6, 0.35, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

function validate(form, activeCategory) {
  const errors = {};
  if (activeCategory === "report-ad" && !form.description.trim()) {
    errors.description = "Please describe the issue with the advertisement.";
  }
  if (!form.description.trim()) {
    errors.description = "Description is required.";
  }
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Please enter a valid email address.";
  }
  return errors;
}

export default function HelpSupportPage() {
  const toast = useToast();
  const formRef = useRef(null);
  const categories = data.getCategories();

  const [activeCategory, setActiveCategory] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    whatsapp: "",
    problemType: "Website Bug",
    emirate: "",
    relatedCategory: "",
    description: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState(null);

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "help" });
  }, []);

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const selectCategory = (catId) => {
    setActiveCategory(catId);
    setSubmitted(false);
    setSubmittedTicket(null);
    setErrors({});
    const defaults = CATEGORY_DEFAULTS[catId] || {};
    setForm((f) => ({
      ...f,
      problemType: defaults.problemType || "Other",
      emirate: defaults.emirate || "",
    }));
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form, activeCategory);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    try {
      const ticket = SupportService.create({
        category: activeCategory,
        ...form,
      });
      AnalyticsService.track("support_ticket_submitted", {
        category: activeCategory,
        problemType: form.problemType,
      });
      setSubmittedTicket(ticket);
      setSubmitted(true);
      toast.success("Your support request has been submitted.");
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setActiveCategory(null);
    setForm({
      name: "",
      email: "",
      whatsapp: "",
      problemType: "Website Bug",
      emirate: "",
      relatedCategory: "",
      description: "",
    });
    setErrors({});
    setSubmitted(false);
    setSubmittedTicket(null);
  };

  const showProblemType = ["report-problem", "report-ad", "account-help"].includes(activeCategory);
  const showEmirate = ["report-problem", "report-ad", "account-help"].includes(activeCategory);
  const showRelatedCategory = activeCategory === "report-ad";

  return (
    <>
      <PageHero
        eyebrow="Help & Support"
        title="Help & Support"
        description="We're here to help. Tell us what you need and our admin team will review your request."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="shell">
          <Breadcrumb
            items={[{ label: "Home", to: "/" }, { label: "Help & Support" }]}
            className="mb-8"
          />

          {/* ── Category Selection ─────────────────────────────── */}
          <div className="mx-auto max-w-4xl">
            <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">
              What do you need help with?
            </h2>
            <p className="mt-1 text-sm text-ink/55">
              Select a category and we'll show you the right form.
            </p>

            <motion.div
              className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {SUPPORT_CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                const isActive = activeCategory === cat.id;
                return (
                  <motion.button
                    key={cat.id}
                    type="button"
                    variants={fadeUp}
                    onClick={() => selectCategory(cat.id)}
                    className={`group relative flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "border-brand-green-700/40 bg-brand-green-50/80 shadow-lift"
                        : "border-ink/8 bg-white shadow-soft hover:-translate-y-0.5 hover:border-brand-green-700/25 hover:shadow-lift"
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                        isActive
                          ? "bg-uae-green-gradient text-white shadow-glowGreen"
                          : "bg-brand-green-50 text-brand-green-700 group-hover:bg-brand-green-700 group-hover:text-white"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3
                        className={`font-display text-sm font-bold transition-colors ${
                          isActive ? "text-brand-green-800" : "text-ink"
                        }`}
                      >
                        {cat.label}
                      </h3>
                    </div>
                    {isActive && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-green-600" />
                    )}
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          {/* ── Form ────────────────────────────────────────────── */}
          <AnimatePresence mode="wait">
            {activeCategory && !submitted && (
              <motion.div
                key={activeCategory}
                ref={formRef}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.21, 0.6, 0.35, 1] }}
                className="mx-auto mt-10 max-w-2xl"
              >
                <div className="rounded-[28px] border border-ink/8 bg-white p-6 shadow-soft sm:p-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">
                        Submit Your Request
                      </h2>
                      <p className="mt-1 text-sm text-ink/55">
                        {SUPPORT_CATEGORIES.find((c) => c.id === activeCategory)?.label}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-cream px-3.5 py-1.5 text-xs font-bold text-ink/60 transition-colors hover:border-ink/20 hover:text-ink cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Change
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Name" hint="Optional">
                        <Input
                          value={form.name}
                          onChange={(e) => set("name", e.target.value)}
                          placeholder="Your name"
                        />
                      </Field>
                      <Field label="Email" hint="Optional but recommended" error={errors.email}>
                        <Input
                          type="email"
                          value={form.email}
                          onChange={(e) => set("email", e.target.value)}
                          placeholder="you@example.com"
                          invalid={!!errors.email}
                        />
                      </Field>
                    </div>

                    <Field label="WhatsApp / Contact Number" hint="Optional">
                      <Input
                        value={form.whatsapp}
                        onChange={(e) => set("whatsapp", e.target.value)}
                        placeholder="+971 ..."
                      />
                    </Field>

                    {showProblemType && (
                      <Field label="Problem Type">
                        <Select
                          value={form.problemType}
                          onChange={(e) => set("problemType", e.target.value)}
                        >
                          {SUPPORT_PROBLEM_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </Select>
                      </Field>
                    )}

                    {showEmirate && (
                      <Field label="Related Emirate">
                        <Select
                          value={form.emirate}
                          onChange={(e) => set("emirate", e.target.value)}
                        >
                          <option value="">Select emirate</option>
                          {SUPPORT_EMIRATES.map((e) => (
                            <option key={e} value={e}>
                              {e}
                            </option>
                          ))}
                        </Select>
                      </Field>
                    )}

                    {showRelatedCategory && (
                      <Field label="Related Category" hint="Optional">
                        <Select
                          value={form.relatedCategory}
                          onChange={(e) => set("relatedCategory", e.target.value)}
                        >
                          <option value="">Select category</option>
                          {categories.map((c) => (
                            <option key={c.id} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </Select>
                      </Field>
                    )}

                    <Field label="Description" error={errors.description}>
                      <Textarea
                        value={form.description}
                        onChange={(e) => set("description", e.target.value)}
                        placeholder="Describe your problem clearly..."
                        invalid={!!errors.description}
                      />
                    </Field>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-uae-green-gradient px-6 py-3.5 text-sm font-bold text-white shadow-glowGreen transition-all duration-300 hover:shadow-lift hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                      {submitting ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Submit Report
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </motion.div>
            )}

            {/* ── Success State ─────────────────────────────────── */}
            {submitted && submittedTicket && (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.21, 0.6, 0.35, 1] }}
                className="mx-auto mt-10 max-w-2xl"
              >
                <div className="rounded-[28px] border border-brand-green-700/20 bg-gradient-to-b from-brand-green-50/80 to-white p-8 text-center shadow-soft sm:p-10">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-uae-green-gradient text-white shadow-glowGreen">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-ink">
                    Report Submitted Successfully
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">
                    Thank you. Your request has been received by the UAE Deals admin team.
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-green-700/20 bg-brand-green-50 px-4 py-2">
                    <span className="text-xs font-bold text-ink/50">Reference:</span>
                    <span className="font-display text-sm font-extrabold text-brand-green-800">
                      {submittedTicket.refId}
                    </span>
                  </div>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <Button to="/" variant="primary" size="sm">
                      Back to Home
                    </Button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-5 py-2.5 text-sm font-bold text-ink shadow-soft transition-all hover:border-brand-green-700/25 hover:shadow-lift cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Submit Another Request
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Quick Support Cards ─────────────────────────────── */}
          <div className="mx-auto mt-16 max-w-4xl">
            <h2 className="font-display text-lg font-extrabold tracking-tight text-ink">
              Other Ways to Get Help
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                {
                  icon: AlertTriangle,
                  title: "Report a Problem",
                  text: "Found a bug or something isn't working?",
                  cta: "Report an Issue",
                  catId: "report-problem",
                },
                {
                  icon: Users,
                  title: "Community Help",
                  text: "Need help finding or joining a community?",
                  cta: "Get Help",
                  catId: "account-help",
                },
                {
                  icon: Megaphone,
                  title: "Advertising",
                  text: "Want to promote your product or business?",
                  cta: "Advertising Help",
                  catId: "business-advertising",
                },
                {
                  icon: LifeBuoy,
                  title: "General Support",
                  text: "Have another question?",
                  cta: "Contact Support",
                  catId: "general",
                },
              ].map((card) => (
                <button
                  key={card.catId}
                  type="button"
                  onClick={() => selectCategory(card.catId)}
                  className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 cursor-pointer ${
                    activeCategory === card.catId
                      ? "border-brand-green-700/30 bg-brand-green-50/60 shadow-lift"
                      : "border-ink/8 bg-white shadow-soft hover:-translate-y-0.5 hover:border-brand-green-700/20 hover:shadow-lift"
                  }`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-green-50 text-brand-green-700 transition-colors group-hover:bg-brand-green-700 group-hover:text-white">
                    <card.icon className="h-5 w-5" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-sm font-bold text-ink">{card.title}</h3>
                    <p className="text-xs text-ink/50">{card.text}</p>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-brand-green-700 opacity-0 transition-opacity group-hover:opacity-100">
                    {card.cta} →
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ── Trust Bar ───────────────────────────────────────── */}
          <div className="mx-auto mt-12 max-w-4xl">
            <div className="rounded-2xl border border-ink/8 bg-white/60 p-5 text-center">
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink/45">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-green-600" />
                  Admin-reviewed requests
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand-green-600" />
                  Typically responded to within 24 hours
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
