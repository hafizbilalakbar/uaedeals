import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  CopyX,
  Trash2,
  ScrollText,
  Flag,
  Activity,
  Lock,
  BadgeCheck,
} from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const safetyFeatures = [
  { icon: ShieldCheck, title: "Ad Moderation", text: "Ads are reviewed against community rules before publishing." },
  { icon: CopyX, title: "Duplicate Ad Reduction", text: "Repeated or identical posts are removed to keep feeds clean." },
  { icon: Trash2, title: "Spam Control", text: "Spam and low-quality content is actively filtered out." },
  { icon: ScrollText, title: "Community Rules", text: "Clear, visible rules set expectations for every member." },
  { icon: Flag, title: "Report & Block Guidance", text: "Clear guidance on reporting content and blocking users." },
  { icon: Activity, title: "Suspicious Activity Review", text: "Reported activity is reviewed by the admin." },
  { icon: Lock, title: "Privacy Awareness", text: "Members are reminded to keep payments and OTPs private." },
  { icon: BadgeCheck, title: "Seller Verification Roadmap", text: "Verified seller badges are planned for the future." },
];

export default function SafetySection() {
  const reduced = useReducedMotion();

  return (
    <section id="safety" className="relative overflow-hidden bg-uae-dark-gradient py-24 text-white sm:py-28">
      <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-brand-green-700/25 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-80 w-80 rounded-full bg-brand-red-600/20 blur-[110px]" />

      <div className="shell relative">
        <SectionHeading
          dark
          eyebrow="Safety Approach"
          title="Safer Buying & Selling Starts With Better Communities"
          description="We actively work to reduce spam, misleading advertisements and suspicious content through community rules and moderation."
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Floating shield */}
          <div className="order-2 mx-auto flex w-full max-w-sm flex-col items-center text-center lg:order-1">
            <motion.div
              className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52"
              animate={reduced ? {} : { y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* UAE red + green glow */}
              <span className="absolute inset-0 rounded-full bg-brand-green-700/30 blur-2xl" />
              <span className="absolute inset-2 rounded-full bg-brand-red-600/20 blur-xl" />
              <motion.span
                className="relative flex h-36 w-36 items-center justify-center rounded-[34px] border border-white/15 bg-white/[0.06] backdrop-blur sm:h-44 sm:w-44"
                animate={reduced ? {} : { rotate: [0, 1.5, 0, -1.5, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              >
                <motion.span
                  className="flex h-24 w-24 items-center justify-center rounded-full bg-uae-green-gradient text-white shadow-glowGreen sm:h-28 sm:w-28"
                  animate={reduced ? {} : { scale: [1, 1.06, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ShieldCheck className="h-11 w-11 sm:h-12 sm:w-12" aria-hidden="true" />
                </motion.span>
              </motion.span>
              {/* orbiting dots */}
              <span className="absolute -left-2 top-6 h-3 w-3 rounded-full bg-brand-green-400/80" />
              <span className="absolute -right-1 bottom-8 h-2.5 w-2.5 rounded-full bg-brand-red-400/80" />
            </motion.div>

            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
              Moderation reduces risk — it cannot eliminate all fraud. Stay alert, verify everything
              and never share payment passwords or OTPs.
            </p>
          </div>

          {/* Feature grid */}
          <div className="order-1 grid gap-4 sm:grid-cols-2 lg:order-2">
            {safetyFeatures.map((f, i) => (
              <Reveal key={f.title} delay={Math.min(i * 0.05, 0.35)} className="h-full">
                <div className="flex h-full gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition-colors duration-300 hover:border-brand-green-400/30 hover:bg-white/[0.07]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-brand-green-400">
                    <f.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-bold text-white">{f.title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-white/60">{f.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}