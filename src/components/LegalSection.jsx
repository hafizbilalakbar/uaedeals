import React from "react";
import { Scale, RefreshCcw, ExternalLink } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { policies } from "../config/policies";

export default function LegalSection({ onOpenPolicy }) {
  return (
    <section id="legal" className="relative bg-white py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Legal"
          title="Legal Information & Disclaimer"
          description="UAE Deals is transparent about what it does and does not guarantee."
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="h-full rounded-3xl border border-ink/8 bg-cream/60 p-7 sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-uae-dark-gradient text-white">
                <Scale className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-extrabold text-ink">
                What UAE Deals Is &amp; Isn't
              </h3>
              <ul className="mt-5 space-y-3">
                {policies.legalDisclaimer.paragraphs.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink/70">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green-700" />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-2xl bg-white px-4 py-3 text-[13px] leading-relaxed text-ink/50">
                Wording is configurable for review by a qualified UAE legal professional before
                production launch.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-brand-green-700/25 bg-gradient-to-b from-brand-green-50/80 to-white p-7 shadow-soft sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-uae-green-gradient text-white shadow-glowGreen">
                <RefreshCcw className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-extrabold text-ink">
                {policies.refund.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{policies.refund.lead}</p>
              <ul className="mt-4 space-y-3">
                {policies.refund.paragraphs.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink/70">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red-600" />
                    {p}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onOpenPolicy("refund")}
                className="mt-auto inline-flex w-fit cursor-pointer items-center gap-2 pt-6 text-sm font-bold text-brand-green-800 underline-offset-4 transition-colors hover:text-brand-green-600 hover:underline"
              >
                View Refund Policy
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}