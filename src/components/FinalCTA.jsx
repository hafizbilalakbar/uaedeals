import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import UAEFlag from "./ui/UAEFlag";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import { Megaphone } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-2 sm:pb-20">
      <div className="shell">
        <motion.div
          className="relative overflow-hidden rounded-[40px] bg-uae-dark-gradient px-6 py-14 text-center sm:px-12 sm:py-18"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Ambient glows */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand-green-700/25 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-brand-red-600/20 blur-[100px]" />

          {/* Subtle waving UAE flags in background */}
          <div className="pointer-events-none absolute left-6 top-8 hidden opacity-20 sm:block">
            <UAEFlag className="h-16 w-24" animate={false} />
          </div>
          <div className="pointer-events-none absolute bottom-8 right-6 hidden rotate-6 opacity-15 sm:block">
            <UAEFlag className="h-16 w-24" animate={false} />
          </div>
          <div className="pointer-events-none absolute -right-8 top-1/2 hidden -translate-y-1/2 lg:block">
            <UAEFlag className="h-24 w-36 opacity-[0.08]" animate={false} />
          </div>

          {/* Top glow border */}
          <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-brand-green-400/25 to-transparent" />

          <div className="relative mx-auto max-w-3xl">
            <span className="anim-tracking-in inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-white/85 backdrop-blur">
              <span aria-hidden="true">🇦🇪</span>
              Built for the UAE Buy &amp; Sell Community
            </span>
            <h2 className="anim-blur-in mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Join the UAE{" "}
              <span className="bg-gradient-to-r from-brand-green-400 via-white to-brand-green-300 bg-clip-text text-transparent">
                Buy &amp; Sell Community
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
              Find relevant UAE communities, discover opportunities, and promote your products
              through a simple WhatsApp-based network.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <motion.span whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
                <Link
                  to="/groups"
                  className="inline-flex items-center gap-2.5 rounded-full bg-uae-green-gradient px-8 py-4 text-base font-bold text-white shadow-glowGreen transition-shadow duration-300 hover:shadow-lift"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Explore WhatsApp Groups
                </Link>
              </motion.span>
              <motion.span whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
                <Link
                  to="/advertising"
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.06] px-8 py-4 text-base font-bold text-white backdrop-blur transition-all duration-250 hover:border-white/35 hover:bg-white/10"
                >
                  <Megaphone className="h-5 w-5" aria-hidden="true" />
                  Post Your Ad
                </Link>
              </motion.span>
            </div>

            <p className="mt-6 text-[13px] text-white/45">
              Your product. Your price. Your conversation.{" "}
              <span className="text-white/60">UAE Deals provides the audience and community — you make the decisions.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
