import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export default function PageHero({
  eyebrow,
  title,
  description,
  children,
  dark = false,
  className = "",
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36",
        dark
          ? "bg-uae-dark-gradient text-white"
          : "border-b border-ink/5 bg-gradient-to-b from-cream to-surface text-ink",
        className
      )}
    >
      {dark && (
        <>
          <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-green-700/20 blur-[120px]" />
          <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand-red-600/15 blur-[120px]" />
        </>
      )}
      {!dark && (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,115,47,0.04),transparent)]" />
      )}
      <div className="shell relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          {eyebrow && (
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]",
                dark
                  ? "border border-white/15 bg-white/5 text-white/80"
                  : "border border-brand-green-700/12 bg-brand-green-700/[0.04] text-brand-green-800"
              )}
            >
              {eyebrow}
            </span>
          )}
          <h1
            className={cn(
              "mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl",
              dark ? "text-white" : "text-ink"
            )}
          >
            {title}
          </h1>
          {description && (
            <p
              className={cn(
                "mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg",
                dark ? "text-white/65" : "text-ink/55"
              )}
            >
              {description}
            </p>
          )}
          {children && <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
