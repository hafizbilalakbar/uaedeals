import React from "react";
import { motion } from "framer-motion";
import UAEFlag from "./ui/UAEFlag";
import { site } from "../config/site";

export default function MissionSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="shell">
        <motion.div
          className="relative overflow-hidden rounded-[36px] bg-uae-dark-gradient p-8 text-center sm:p-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.21, 0.6, 0.35, 1] }}
        >
          <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-brand-green-700/25 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-brand-red-600/20 blur-[90px]" />

          <div className="relative mx-auto flex max-w-3xl flex-col items-center">
            <div className="flex items-center gap-4">
              <span className="hidden h-px w-14 bg-gradient-to-r from-transparent to-white/30 sm:block" />
              <UAEFlag className="h-12 w-[72px] sm:h-14 sm:w-[84px]" />
              <span className="hidden h-px w-14 bg-gradient-to-l from-transparent to-white/30 sm:block" />
            </div>
            <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.22em] text-brand-green-400">
              Our Mission
            </p>
            <p className="mt-4 font-display text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-[1.3]">
              {site.mission}
            </p>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/65">
              {site.centralMessage}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}