import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Users,
  Flag,
  Megaphone,
  LifeBuoy,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Reply,
  Search,
} from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Breadcrumb from "../components/ui/Breadcrumb";
import SupportRequestForm from "../components/support/SupportRequestForm";
import { AnalyticsService } from "../lib/services";

const CATEGORY_ICONS = {
  "report-problem": AlertTriangle,
  "account-help": Users,
  "report-ad": Flag,
  "business-advertising": Megaphone,
  general: LifeBuoy,
};

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.21, 0.6, 0.35, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

export default function HelpSupportPage() {
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "help" });
  }, []);

  const selectCategory = (catId) => {
    setActiveCategory(catId);
    setTimeout(() => {
      document.getElementById("support-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <>
      {/* Header */}
      <PageHero
        eyebrow="Help & Support"
        title="Help & Support Center"
        description="We're here to help. Tell us what you need and our admin team will review, respond to and resolve your request."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="shell">
          {/* Breadcrumb */}
          <Breadcrumb
            items={[{ label: "Home", to: "/" }, { label: "Help & Support" }]}
            className="mb-8"
          />

          {/* ── Introduction ─────────────────────────────────────── */}
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              How can we help you today?
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink/60 sm:text-base">
              Choose the category that best matches your request. One simple form will adapt to
              show exactly the fields you need — no clutter, no duplicate forms.
            </p>
          </div>

          {/* ── Category Selection ───────────────────────────────── */}
          <div className="mx-auto mt-10 max-w-4xl">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">
                  What do you need help with?
                </h2>
                <p className="mt-1 text-sm text-ink/55">Select one category to continue.</p>
              </div>
            </div>

            <motion.div
              className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              {[
                { id: "report-problem", label: "Report a Problem", desc: "Bugs or something not working" },
                { id: "account-help", label: "Account / Community", desc: "Account or community help" },
                { id: "report-ad", label: "Report an Ad", desc: "Flag an advertisement" },
                { id: "business-advertising", label: "Business / Advertising", desc: "Promote or advertise" },
                { id: "general", label: "General Support", desc: "Anything else" },
              ].map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id];
                const isActive = activeCategory === cat.id;
                return (
                  <motion.button
                    key={cat.id}
                    type="button"
                    variants={fadeUp}
                    onClick={() => selectCategory(cat.id)}
                    aria-pressed={isActive}
                    className={`group relative flex cursor-pointer items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-300 ${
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
                    <div className="min-w-0 flex-1">
                      <h3
                        className={`font-display text-sm font-bold transition-colors ${
                          isActive ? "text-brand-green-800" : "text-ink"
                        }`}
                      >
                        {cat.label}
                      </h3>
                      <p className="mt-0.5 text-xs text-ink/50">{cat.desc}</p>
                    </div>
                    {isActive && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-green-600" aria-hidden="true" />
                    )}
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          {/* ── ONE Universal Support Form ───────────────────────── */}
          <div id="support-form" className="mx-auto mt-10 max-w-2xl scroll-mt-24">
            {activeCategory ? (
              <SupportRequestForm category={activeCategory} onReset={() => setActiveCategory(null)} />
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-[28px] border border-dashed border-ink/15 bg-white/70 p-8 text-center shadow-soft sm:p-10"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green-50 text-brand-green-700">
                  <Search className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-extrabold tracking-tight text-ink">
                  Select a category to begin
                </h3>
                <p className="mx-auto mt-1 max-w-sm text-sm text-ink/55">
                  The single form below may look the same, but it adapts automatically to the
                  category you choose.
                </p>
              </motion.div>
            )}
          </div>

          {/* ── Admin Response Information ───────────────────────── */}
          <div className="mx-auto mt-14 max-w-4xl">
            <h2 className="text-center font-display text-lg font-extrabold tracking-tight text-ink">
              What happens after you submit?
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Clock, title: "1. Received", text: "Your request lands in the admin Support Requests inbox, each with its own reference ID." },
                { icon: Search, title: "2. Reviewed", text: "Our admin team reviews the details, updates the status, and may reply with next steps." },
                { icon: Reply, title: "3. Resolved", text: "The status moves to Resolved or Closed once your request is handled." },
              ].map((s) => (
                <div key={s.title} className="rounded-2xl border border-ink/8 bg-white p-5 text-center shadow-soft">
                  <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green-50 text-brand-green-700">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-ink">{s.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink/55">{s.text}</p>
                </div>
              ))}
            </div>

            {/* Trust bar */}
            <div className="mt-10 rounded-2xl border border-ink/8 bg-white/60 p-5 text-center">
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink/45">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-green-600" aria-hidden="true" />
                  Admin-reviewed requests
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-brand-green-600" aria-hidden="true" />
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
