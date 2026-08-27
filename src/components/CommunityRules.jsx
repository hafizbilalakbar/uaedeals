import React from "react";
import { Ban, Flag, MessageCircleQuestion } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";
import { policies } from "../config/policies";
import { contact } from "../config/contact";

export default function CommunityRules({ onOpenPolicy }) {
  const reportHref = contact.whatsappReport;
  const adminHref = contact.whatsappAdmin;

  return (
    <section id="rules" className="relative bg-cream py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Community Standards"
          title="Community Rules"
          description="Every UAE Deals community is governed by the same simple standards — keeping the network safe, clean and useful."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {policies.terms.rules.map((rule, i) => (
            <Reveal key={rule} delay={Math.min(i * 0.04, 0.35)} className="h-full">
              <div className="flex h-full items-start gap-3.5 rounded-3xl border border-ink/8 bg-white p-5 shadow-soft transition-colors duration-300 hover:border-brand-red-600/30">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-uae-red-gradient text-white">
                  <Ban className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <p className="pt-2 text-[15px] font-semibold leading-snug text-ink/80">{rule}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 rounded-3xl border border-ink/8 bg-white/70 px-6 py-8 text-center sm:flex-row sm:justify-center sm:text-left">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-red-600/10 text-brand-red-700">
              <Flag className="h-5.5 w-5.5" aria-hidden="true" />
            </span>
            <p className="flex-1 text-sm leading-relaxed text-ink/65">
              Seen something that violates the rules? Report it to the admin — suspicious content
              and activity are reviewed.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {reportHref ? (
                <Button href={reportHref} variant="red" size="sm" target="_blank" rel="noopener noreferrer">
                  Report a Problem
                </Button>
              ) : (
                <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-ink/10 bg-ink/[0.03] px-4 py-2 text-sm font-semibold text-ink/40">
                  Report a Problem · coming soon
                </span>
              )}
              {adminHref ? (
                <Button href={adminHref} variant="outline" size="sm" target="_blank" rel="noopener noreferrer">
                  Contact Admin
                </Button>
              ) : (
                <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-ink/10 bg-ink/[0.03] px-4 py-2 text-sm font-semibold text-ink/40">
                  Contact Admin · coming soon
                </span>
              )}
              <button
                type="button"
                onClick={() => onOpenPolicy("rules")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/12 bg-white px-4 py-2 text-sm font-semibold text-ink/70 transition-colors hover:border-brand-green-700/40 hover:text-brand-green-800"
              >
                <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />
                Full Rules
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}