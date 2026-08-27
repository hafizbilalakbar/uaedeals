import React from "react";
import { Quote, MessageSquarePlus } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import { reviews, reviewsConfig } from "../config/reviews";

/**
 * Testimonials section — shows only REAL, verified reviews.
 * Until real reviews are approved, a professional empty state is shown.
 * The reviews array can later be loaded from a database or CMS.
 */
export default function Testimonials() {
  const hasReviews = reviews.length > 0;

  return (
    <section id="reviews" className="relative bg-cream py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Social Proof"
          title="What Our Community Says"
          description="Only real, verified community feedback is displayed — never fabricated testimonials."
        />

        {hasReviews ? (
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={r.id || `${r.name}-${i}`} delay={Math.min(i * 0.07, 0.35)} className="h-full">
                <figure className="flex h-full flex-col rounded-3xl border border-ink/8 bg-white p-7 shadow-soft">
                  <Quote className="h-7 w-7 text-brand-green-700/25" aria-hidden="true" />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/75">
                    {r.text}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/8 pt-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-uae-green-gradient font-display text-sm font-extrabold text-white">
                      {r.name.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-ink">{r.name}</p>
                      <p className="text-xs text-ink/50">
                        {[r.category, r.date].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                    {r.verified && (
                      <span className="ml-auto rounded-full bg-brand-green-700/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-green-800">
                        Verified
                      </span>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="mt-14">
            <div className="mx-auto max-w-xl rounded-[32px] border border-dashed border-ink/15 bg-white/70 px-8 py-14 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-green-700/10 text-brand-green-800">
                <MessageSquarePlus className="h-8 w-8" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight text-ink">
                {reviewsConfig.emptyMessage}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/55">{reviewsConfig.emptyNote}</p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}