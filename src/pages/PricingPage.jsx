import React, { useEffect } from "react";
import { ArrowRight, Info, Check, X, Building2 } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import SectionHeading from "../components/ui/SectionHeading";
import PackageCard from "../components/ui/PackageCard";
import Button from "../components/ui/Button";
import Reveal from "../components/ui/Reveal";
import { data } from "../lib/data";
import { AnalyticsService } from "../lib/services";
import { usePageMeta } from "../lib/seo";
import { businessPromotion } from "../config/packages";

const faqs = [
  {
    q: "What does an advertising package include?",
    a: "Every package includes admin review, moderation and publication in the relevant UAE Deals category communities. Packages add a number of ad posts, community coverage, validity and optional featured placement.",
  },
  {
    q: "Is a guaranteed number of impressions or sales included?",
    a: "No. Advertising provides audience reach through the communities. It does not guarantee a specific number of impressions, leads or sales.",
  },
  {
    q: "How do packages work?",
    a: "Buy a package, complete a payment, and after the admin verifies it the package becomes active. You can then submit ads from your Post Your Ad dashboard until you use your included posts.",
  },
  {
    q: "What happens if my ad is rejected?",
    a: "Ads that violate the community rules are not automatically eligible for a refund. Platform-side technical failures that prevent publication may be refunded under the Refund Policy.",
  },
  {
    q: "Are prices in USD or AED?",
    a: "Prices are shown in the configured currency (currently USD). The admin can update currency and prices at any time from the dashboard.",
  },
  {
    q: "What's the difference between product and Real Estate packages?",
    a: "Product packages are for general items — phones, furniture, services and more. Real Estate packages are a separate vertical with property-specific communities, seller types and pricing for owners, agents, agencies, developers and investors.",
  },
];

const howItWorks = [
  { step: "01", title: "Pick a Package", text: "Choose the package that fits your selling needs — from a single post to full coverage." },
  { step: "02", title: "Complete Payment", text: "Pay via bank transfer, SadaPay or crypto. Upload your payment proof in checkout." },
  { step: "03", title: "Admin Verification", text: "Our team verifies your payment and activates your package — usually within hours." },
  { step: "04", title: "Submit Your Ads", text: "Post your advertisements from your dashboard. Each ad goes through community moderation." },
  { step: "05", title: "Buyers Contact You", text: "Interested buyers reach you directly on WhatsApp — no middleman, no extra fees." },
];

export default function PricingPage() {
  usePageMeta({
    title: "Pricing | UAE Deals",
    description:
      "Clear, affordable advertising packages for UAE sellers — every package under $10. No fake urgency, no invented deadlines.",
  });

  const packages = data.getPackages();
  const promotion = data.getPromotion();
  const showPromo = promotion.active && promotion.showOriginalPrice;

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "pricing" });
  }, []);

  const comparisonRows = [
    { label: "Ad posts", get: (p) => `${p.posts} post${p.posts === 1 ? "" : "s"}` },
    { label: "Communities", get: (p) => (p.communityLimit === 0 ? "All relevant" : `Up to ${p.communityLimit}`) },
    { label: "Validity", get: (p) => `${p.validityDays} days` },
    { label: "Featured placement", get: (p) => (p.featuredPlacement ? <Check className="h-4 w-4 text-brand-green-700" aria-hidden="true" /> : <X className="h-4 w-4 text-ink/30" aria-hidden="true" />) },
    { label: "Priority review", get: (p) => (p.priorityReview ? <Check className="h-4 w-4 text-brand-green-700" aria-hidden="true" /> : <X className="h-4 w-4 text-ink/30" aria-hidden="true" />) },
    { label: "Moderation", get: (p) => p.moderation },
  ];

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple, Honest Pricing"
        description={
          showPromo
            ? "Launch pricing is currently active on selected packages. See the current rates below."
            : "No fake urgency, no invented deadlines — just clear package prices you can configure and compare."
        }
      />

      {/* Product packages */}
      <section className="relative bg-white py-20 sm:py-24">
        <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-brand-green-700/10 blur-[120px]" />
        <div className="shell">
          <SectionHeading
            eyebrow="Product Packages"
            title={showPromo ? "Launch Promotion Pricing" : "Choose Your Package"}
            description={
              showPromo
                ? "Limited launch pricing is active. Prices show the current promotional rate where applicable."
                : "Every package includes admin review, moderation and publication in the relevant UAE WhatsApp communities. All packages are under $10."
            }
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {packages.slice(0, 4).map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} index={i} compact />
            ))}
          </div>
          {packages.length > 4 && (
            <div className="mx-auto mt-4 grid max-w-3xl gap-4 sm:grid-cols-2">
              {packages.slice(4).map((pkg, i) => (
                <PackageCard key={pkg.id} pkg={pkg} index={i} compact />
              ))}
            </div>
          )}

          <Reveal delay={0.08} className="mt-8">
            <p className="mx-auto flex max-w-2xl items-start gap-2.5 rounded-2xl border border-brand-red-600/20 bg-brand-red-50/60 px-5 py-4 text-sm leading-relaxed text-ink/70">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-600" aria-hidden="true" />
              <span>
                Advertising provides audience reach through the communities. It does not guarantee a
                specific number of impressions, leads or sales. Prices are configurable by the admin.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Comparison table */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Compare"
            title="Compare All Packages Side by Side"
            description="See exactly what each package includes before you choose."
          />
          <div className="mx-auto mt-12 max-w-6xl overflow-x-auto">
            <table className="w-full min-w-[760px] border-separate border-spacing-0 overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-soft">
              <thead>
                <tr className="bg-cream/80">
                  <th className="px-5 py-4 text-left text-sm font-bold text-ink/60">Package</th>
                  {packages.map((p) => (
                    <th key={p.id} className="px-5 py-4 text-left">
                      <span className="flex flex-col">
                        <span className="font-display text-[15px] font-extrabold text-ink">{p.name}</span>
                        <span className="mt-0.5 text-xs font-semibold text-brand-green-700">
                          {p.currency} {p.price} {p.unit}
                        </span>
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-t border-ink/6">
                    <td className="px-5 py-3.5 text-sm font-bold text-ink/70">{row.label}</td>
                    {packages.map((p) => (
                      <td key={p.id} className="px-5 py-3.5 text-sm text-ink/65">
                        {row.get(p)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-ink/6">
                  <td className="px-5 py-3.5 text-sm font-bold text-ink/70">Key features</td>
                  {packages.map((p) => (
                    <td key={p.id} className="px-5 py-3.5 align-top">
                      <ul className="space-y-1.5">
                        {p.features.map((f) => (
                          <li key={f} className="flex items-start gap-1.5 text-[13px] text-ink/65">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green-700" aria-hidden="true" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Business promotion */}
      <section className="bg-white py-20 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Business Promotion"
            title="Recurring Promotion for Businesses"
            description="Run repeated, scheduled promotion instead of one-off ads — with the same honest expectations."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {businessPromotion.options.map((opt, i) => (
              <Reveal key={opt.id} delay={i * 0.07} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-ink/8 bg-cream/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-green-700/30 hover:bg-white hover:shadow-soft">
                  <h3 className="font-display text-lg font-extrabold text-ink">{opt.name}</h3>
                  <p className="mt-1 flex-1 text-sm leading-relaxed text-ink/60">{opt.text}</p>
                  <p className="mt-4 flex items-end gap-1.5">
                    <span className="font-display text-3xl font-extrabold text-ink">${opt.price}</span>
                    <span className="pb-1 text-sm font-semibold text-ink/45">/ {opt.unit.replace("per ", "")}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-8">
            <p className="mx-auto flex max-w-2xl items-start gap-2.5 rounded-2xl border border-brand-red-600/20 bg-brand-red-50/60 px-5 py-4 text-sm leading-relaxed text-ink/70">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-600" aria-hidden="true" />
              <span>
                Business promotion provides repeated visibility through the communities. It does not
                guarantee a specific number of impressions, leads or sales.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Real Estate callout */}
      <section className="relative overflow-hidden bg-ink py-20 sm:py-24">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-green-700/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-60 w-60 rounded-full bg-brand-red-600/15 blur-[100px]" />
        <div className="shell relative">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <Building2 className="h-7 w-7 text-white" aria-hidden="true" />
            </span>
            <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Advertising Property?
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/70">
              Real Estate is a separate vertical with its own communities, seller types and pricing — designed for property owners, agents, agencies, developers and investors across the UAE.
            </p>
            <Button to="/real-estate/advertise" variant="white" size="lg" className="mt-8">
              View Real Estate Packages
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* How pricing works */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="How It Works"
            title="How Advertising Works"
            description="Five simple steps from picking a package to getting buyers on WhatsApp."
          />
          <div className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {howItWorks.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col items-center text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-uae-green-gradient font-display text-lg font-extrabold text-white shadow-glowGreen">
                    {s.step}
                  </span>
                  <h3 className="mt-4 font-display text-[15px] font-bold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink/60">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Pricing FAQ"
            title="Pricing Questions, Answered"
            description="Everything you need to know about how packages work."
          />
          <div className="mx-auto mt-10 max-w-3xl space-y-3">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-3xl border border-ink/8 bg-cream/40 p-6">
                <h3 className="font-display text-[15px] font-bold text-ink">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="shell text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Ready to Start Selling?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink/60">
            Pick a package, complete payment, and your ad goes live in the relevant UAE communities — all for under $10.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button to="/advertising" variant="primary" size="lg">
              Post Your Ad
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </Button>
            <Button to="/how-it-works" variant="outline" size="lg">
              Learn How It Works
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
