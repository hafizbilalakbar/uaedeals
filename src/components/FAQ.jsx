import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { faqs } from "../config/faqs";

function FaqItem({ faq, index, open, onToggle }) {
  const isOpen = open === index;
  return (
    <div
      className={`overflow-hidden rounded-3xl border transition-all duration-350 ease-out-expo ${
        isOpen
          ? "border-brand-green-700/30 bg-white shadow-premium"
          : "border-ink/8 bg-white/70 hover:border-brand-green-700/20 hover:bg-white hover:shadow-soft"
      }`}
    >
      <button
        type="button"
        onClick={() => onToggle(isOpen ? null : index)}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-display text-[15px] font-bold text-ink sm:text-base">{faq.q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
            isOpen ? "bg-uae-green-gradient text-white shadow-glowGreen" : "bg-ink/5 text-ink/60"
          }`}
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
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="px-6 pb-6 text-sm leading-relaxed text-ink/65">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" className="relative bg-white py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_100%,rgba(0,115,47,0.02),transparent)]" />
      <div className="shell relative">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Straight answers about joining, advertising, safety and responsibility."
        />

        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {faqs.map((f, i) => (
            <FaqItem key={f.q} faq={f} index={i} open={open} onToggle={setOpen} />
          ))}
        </div>

        <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-ink/50">
          <HelpCircle className="h-4 w-4 text-brand-green-700" aria-hidden="true" />
          Still have questions? Use the Need Help section below.
        </p>
      </div>
    </section>
  );
}
