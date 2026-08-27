import React from "react";
import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  gradient = false,
  className = "",
}) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <Reveal className={`max-w-3xl ${alignCls} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] ${
            dark
              ? "border-white/15 bg-white/5 text-brand-green-400"
              : "border-brand-green-700/15 bg-brand-green-50/80 text-brand-green-800"
          }`}
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-red-600" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-5 font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[42px] ${
          gradient
            ? "text-gradient-green"
            : dark
              ? "text-white"
              : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? "text-white/60" : "text-ink/55"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
