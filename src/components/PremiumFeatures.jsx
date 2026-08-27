import React from "react";
import {
  BadgeCheck,
  Star,
  Briefcase,
  BarChart3,
  Building2,
  Gem,
  Globe,
  Smartphone,
} from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const features = [
  { icon: BadgeCheck, title: "Verified Seller Badges", text: "Identity checks that help buyers recognize verified sellers." },
  { icon: Star, title: "Featured Ads", text: "Extra visibility options for sellers who want to stand out." },
  { icon: Briefcase, title: "Business Promotion Packages", text: "Tailored plans for UAE businesses and wholesalers." },
  { icon: BarChart3, title: "Advertising Analytics", text: "See how your ads perform across the communities." },
  { icon: Building2, title: "Business Profiles", text: "Dedicated profiles for businesses promoting regularly." },
  { icon: Gem, title: "Premium Listings", text: "Premium placement for high-value products." },
  { icon: Globe, title: "Website Marketplace Integration", text: "A full UAE marketplace experience on the website." },
  { icon: Smartphone, title: "Dedicated Mobile Application", text: "A native UAE Deals app experience on mobile." },
];

export default function PremiumFeatures() {
  return (
    <section className="relative overflow-hidden bg-uae-dark-gradient py-24 text-white sm:py-28">
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-brand-green-700/20 blur-[110px]" />
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-brand-red-600/15 blur-[110px]" />

      <div className="shell relative">
        <SectionHeading
          dark
          eyebrow="Future Roadmap"
          title="More Powerful Tools Are Coming"
          description="UAE Deals is growing into a larger UAE-focused commerce discovery platform — these capabilities are on the roadmap."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={Math.min(i * 0.05, 0.35)} className="h-full">
              <div className="relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors duration-300 hover:border-brand-green-400/30 hover:bg-white/[0.07]">
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-brand-green-400">
                    <f.icon className="h-5.5 w-5.5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/60">
                    Coming Soon
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[16px] font-bold text-white">{f.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10">
          <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-white/55">
            These features are planned, not available yet. They will be released in stages and
            announced inside the communities when ready.
          </p>
        </Reveal>
      </div>
    </section>
  );
}