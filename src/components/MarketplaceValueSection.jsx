import React from "react";
import { motion } from "framer-motion";
import { Target, Zap, MessageCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  {
    icon: Target,
    title: "Reach the Right Audience",
    text: "Connect your product with communities relevant to your Emirate and category.",
  },
  {
    icon: Zap,
    title: "Promote Without Complexity",
    text: "Share your product details through a simple process instead of creating complicated marketplace listings.",
  },
  {
    icon: MessageCircle,
    title: "Connect With Interested Buyers",
    text: "Make it easier for buyers to discover relevant products and connect with sellers.",
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.21, 0.6, 0.35, 1] } },
};

export default function MarketplaceValueSection() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(0,115,47,0.025),transparent)]" />
      <div className="shell relative max-w-5xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-green-700/15 bg-brand-green-50/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-green-700">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-red-600" aria-hidden="true" />
            Why UAE Deals
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Turn Local Communities Into Your Marketplace
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-ink/60">
            UAE Deals helps sellers get their products in front of relevant
            buyers through Emirate- and category-focused communities.
          </p>
        </div>

        <motion.div
          className="mt-10 grid gap-5 sm:grid-cols-3"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
        >
          {benefits.map((b) => (
            <motion.div key={b.title} variants={fadeUp}>
              <div className="group h-full rounded-3xl border border-ink/8 bg-cream/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-green-700/25 hover:bg-white hover:shadow-lift">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-uae-green-gradient text-white shadow-glowGreen transition-transform duration-300 group-hover:scale-110">
                  <b.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-extrabold text-ink">
                  {b.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
                  {b.text}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <Link
            to="/emirates"
            className="inline-flex items-center gap-2 rounded-full bg-uae-green-gradient px-7 py-3.5 text-sm font-bold text-white shadow-glowGreen transition-all duration-300 hover:shadow-lift hover:-translate-y-0.5"
          >
            Explore UAE Communities
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
