import React from "react";
import { Lock, ShieldCheck, FileText, ScrollText, EyeOff, Flag } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { policies } from "../config/policies";

const icons = [ShieldCheck, FileText, ScrollText, Lock, EyeOff, Flag];

export default function PrivacySection({ onOpenPolicy }) {
  return (
    <section id="privacy" className="relative bg-white py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Privacy"
          title="Your Privacy Matters"
          description="UAE Deals is designed with privacy awareness in mind."
        />

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {policies.privacy.points.map((point, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <div
                    key={point}
                    className="flex gap-3.5 rounded-3xl border border-ink/8 bg-cream/70 p-5 transition-colors duration-300 hover:border-brand-green-700/30 hover:bg-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-green-700/10 text-brand-green-800">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="pt-1 text-sm font-semibold leading-relaxed text-ink/75">
                      {point}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col rounded-3xl border border-ink/8 bg-cream/60 p-7 sm:p-8">
              <h3 className="font-display text-lg font-extrabold text-ink">
                Transparency Is Built In
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">
                No public display of member phone numbers. No unnecessary personal information.
                Controlled advertising submission with clear community rules and responsible
                handling of submitted ad information.
              </p>
              <p className="mt-3 rounded-2xl bg-white px-4 py-3 text-[13px] leading-relaxed text-ink/55">
                {policies.privacy.caveat}
              </p>

              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => onOpenPolicy("privacy")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-uae-green-gradient px-5 py-2.5 text-sm font-bold text-white shadow-glowGreen transition-all hover:shadow-lift"
                >
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  Read Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPolicy("terms")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/12 bg-white px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:border-brand-green-700/40 hover:text-brand-green-800"
                >
                  <ScrollText className="h-4 w-4" aria-hidden="true" />
                  Read Terms &amp; Community Rules
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}