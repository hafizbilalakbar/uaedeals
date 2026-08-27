import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Button from "../components/ui/Button";
import { faqs } from "../config/faqs";
import { AnalyticsService } from "../lib/services";
import { usePageMeta } from "../lib/seo";

function FaqItem({ faq, index, open, onToggle }) {
  const isOpen = open === index;
  return (
    <div className={`overflow-hidden rounded-3xl border transition-all duration-300 ${isOpen ? "border-brand-green-700/30 bg-white shadow-soft" : "border-ink/8 bg-white/70 hover:border-brand-green-700/20"}`}>
      <button
        type="button"
        onClick={() => {
          AnalyticsService.track("faq_open", { question: faq.q });
          onToggle(isOpen ? null : index);
        }}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-display text-[15px] font-bold text-ink sm:text-base">{faq.q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${isOpen ? "bg-uae-green-gradient text-white" : "bg-ink/5 text-ink/60"}`}
        >
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.21, 0.6, 0.35, 1] }}
          >
            <p className="px-6 pb-6 text-sm leading-relaxed text-ink/65">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  usePageMeta({
    title: "FAQ | UAE Deals",
    description: "Frequently asked questions about UAE Deals — joining communities, posting ads, pricing, safety and responsibility.",
  });

  const [open, setOpen] = useState(0);

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "faq" });
  }, []);

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Straight answers about joining, advertising, pricing, safety and responsibility."
      />

      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <div className="mx-auto max-w-3xl space-y-3">
            {faqs.map((f, i) => (
              <FaqItem key={f.q} faq={f} index={i} open={open} onToggle={setOpen} />
            ))}
          </div>

          <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-ink/50">
            <HelpCircle className="h-4 w-4 text-brand-green-700" aria-hidden="true" />
            Still have questions?
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Button to="/contact" variant="outline">Contact Support</Button>
            <Button to="/advertising" variant="primary">Post Your Ad</Button>
          </div>
        </div>
      </section>
    </>
  );
}