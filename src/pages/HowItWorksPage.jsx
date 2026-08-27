import React, { useEffect } from "react";
import { MousePointerClick, Users, Megaphone, Handshake, ArrowRight } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { data } from "../lib/data";
import { AnalyticsService } from "../lib/services";
import { usePageMeta } from "../lib/seo";
import { adFlow } from "../config/pricing";

const steps = [
  { icon: MousePointerClick, step: "Step 1", title: "Choose Your Category", text: "Pick the UAE Deals community that matches what you want to buy or sell." },
  { icon: Users, step: "Step 2", title: "Join the UAE WhatsApp Community", text: "Join the relevant category group through WhatsApp and become part of the community." },
  { icon: Megaphone, step: "Step 3", title: "Discover or Promote Products", text: "Browse listings or submit your own advertisement to the admin for review." },
  { icon: Handshake, step: "Step 4", title: "Connect Directly & Verify", text: "Contact the seller or buyer directly on WhatsApp, verify the deal, and decide for yourself." },
];

export default function HowItWorksPage() {
  usePageMeta({
    title: "How It Works | UAE Deals",
    description: "How UAE Deals works: choose a category, join the community, submit your ad, and connect directly with buyers and sellers.",
  });

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "how-it-works" });
  }, []);

  const site = data.getSite();

  return (
    <>
      <PageHero
        eyebrow="How It Works"
        title="From Community to Deal in 4 Steps"
        description="UAE Deals keeps the process simple — no complicated listings, no waiting around."
      >
        <Button to="/groups" variant="primary" size="lg">
          Explore Communities
          <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
        </Button>
      </PageHero>

      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08} className="h-full">
                <div className="relative h-full rounded-3xl border border-ink/8 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-green-700/30 hover:shadow-lift">
                  <span className="absolute right-6 top-6 font-display text-4xl font-extrabold text-ink/[0.06]">0{i + 1}</span>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-uae-red-gradient text-white shadow-glowRed">
                    <s.icon className="h-5.5 w-5.5" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-red-700">{s.step}</p>
                  <h3 className="mt-1 font-display text-lg font-extrabold tracking-tight text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="For Sellers & Businesses"
            title="How Your Ad Reaches the Community"
            description="A simple, reviewed pipeline from your details to a published advertisement."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-5">
            {adFlow.map((f, i) => (
              <Reveal key={f.step} delay={i * 0.07} className="relative h-full">
                <div className="relative h-full rounded-3xl border border-ink/8 bg-cream/60 p-5 text-center transition-colors duration-300 hover:border-brand-green-700/30">
                  <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-uae-red-gradient font-display text-sm font-extrabold text-white shadow-glowRed">{f.step}</span>
                  <h4 className="mt-3 font-display text-[15px] font-bold text-ink">{f.title}</h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink/60">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.08} className="mt-12">
            <div className="mx-auto max-w-3xl rounded-3xl border border-ink/8 bg-cream/60 p-6 text-center sm:p-8">
              <p className="text-[15px] leading-relaxed text-ink/70">
                <span className="font-display font-bold text-ink">{site.productLine}</span>{" "}
                {site.productLineNote}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <div className="mx-auto grid max-w-4xl gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-brand-green-700/20 bg-brand-green-50/50 p-6 sm:p-7">
                <h3 className="font-display text-lg font-extrabold text-brand-green-900">For Sellers</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">Send your product photos, description, price, location and contact details through the Post Your Ad form.</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/70">After review, your approved advertisement can be published in the relevant category communities.</p>
                <div className="mt-5">
                  <Button to="/advertising" variant="primary">Post Your Ad</Button>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl border border-brand-red-600/20 bg-brand-red-50/50 p-6 sm:p-7">
                <h3 className="font-display text-lg font-extrabold text-brand-red-800">For Buyers</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">Browse relevant communities, discover listings and contact sellers directly.</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/70">Verify the product and seller on your own terms before completing any transaction.</p>
                <div className="mt-5">
                  <Button to="/groups" variant="red">Explore Groups</Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}