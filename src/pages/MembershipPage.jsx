import React, { useEffect } from "react";
import { ShieldCheck, Handshake, ScrollText, Users, ArrowRight } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { data } from "../lib/data";
import { AnalyticsService } from "../lib/services";
import { usePageMeta } from "../lib/seo";

const principles = [
  { icon: ShieldCheck, title: "Moderated Communities", text: "Ads are reviewed before publication to keep communities clean and organized." },
  { icon: Users, title: "Category-Based", text: "Relevant groups so the right offers reach the right audience — no noise." },
  { icon: ScrollText, title: "Clear Rules", text: "Community rules protect quality. Violations may lead to removal from the communities." },
  { icon: Handshake, title: "Direct Deals", text: "Buyers and sellers connect directly on WhatsApp and decide on their own terms." },
];

export default function MembershipPage() {
  usePageMeta({
    title: "Membership | UAE Deals",
    description: "Join UAE Deals — a moderated, category-based UAE buy & sell community network built around trust, privacy and safety.",
  });

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "membership" });
  }, []);

  const site = data.getSite();

  return (
    <>
      <PageHero
        eyebrow="Membership"
        title="Join a UAE Buy & Sell Community That's Actually Organized"
        description="Membership is open to anyone buying, selling or promoting products and services in the UAE. Pick your categories and you're part of the network."
      >
        <Button to="/groups" variant="primary" size="lg">
          Explore Communities
          <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
        </Button>
      </PageHero>

      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={Math.min(i * 0.05, 0.3)} className="h-full">
                <div className="h-full rounded-3xl border border-ink/8 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-green-700/30 hover:shadow-lift">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-uae-green-gradient text-white shadow-glowGreen">
                    <p.icon className="h-5.5 w-5.5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[17px] font-bold text-ink">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="shell">
          <div className="mx-auto max-w-3xl rounded-[32px] border border-brand-green-700/20 bg-gradient-to-b from-brand-green-50/80 to-white p-8 text-center sm:p-10">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{site.centralMessage}</h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink/65">{site.shortStatement}</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Button to="/groups" variant="primary">Browse Communities</Button>
              <Button to="/advertising" variant="outline">Post Your Ad</Button>
            </div>
            <p className="mt-6 text-[13px] text-ink/45">
              Membership is free to join the communities. Advertising packages are optional and clearly priced.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}