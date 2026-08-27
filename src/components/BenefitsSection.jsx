import React from "react";
import {
  BadgeDollarSign,
  MapPin,
  Layers,
  MessageCircle,
  Handshake,
  Zap,
  Send,
  ShieldCheck,
  Store,
  ListChecks,
} from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const benefits = [
  { icon: BadgeDollarSign, title: "Affordable Advertising", text: "Simple, low-cost promotion compared to complex marketplace listing fees." },
  { icon: MapPin, title: "UAE-Focused Audience", text: "Reach people actually buying and selling in the UAE." },
  { icon: Layers, title: "Category-Based Promotion", text: "Your offer lands in communities that match your product." },
  { icon: MessageCircle, title: "WhatsApp-Based Convenience", text: "No new app to learn — everything happens where people already chat." },
  { icon: Handshake, title: "Direct Buyer-Seller Communication", text: "Talk to interested buyers directly. No platform gatekeeping." },
  { icon: Zap, title: "Fast Product Visibility", text: "Approved ads reach relevant communities quickly." },
  { icon: Send, title: "Simple Ad Submission", text: "Send photos and details to the admin — no listing form to build." },
  { icon: ShieldCheck, title: "Community Moderation", text: "Ads are reviewed to keep the communities clean and organized." },
  { icon: Store, title: "Business Promotion Opportunities", text: "Ideal for small businesses promoting products and services." },
  { icon: ListChecks, title: "No Complicated Marketplace Listing Process", text: "Skip the heavy listing workflow and get straight to the audience." },
];

export default function BenefitsSection() {
  return (
    <section className="relative bg-cream py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Benefits"
          title="Why UAE Deals?"
          description="Built for how UAE buyers and sellers actually connect — fast, organized and affordable."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={Math.min(i * 0.04, 0.35)} className="h-full">
              <div className="group h-full rounded-3xl border border-ink/8 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-green-700/30 hover:shadow-lift">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-green-700/10 text-brand-green-800 transition-colors duration-300 group-hover:bg-uae-green-gradient group-hover:text-white">
                  <b.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 font-display text-[15px] font-bold text-ink">{b.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-ink/60">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <div className="relative overflow-hidden rounded-[32px] bg-uae-dark-gradient p-8 text-center sm:p-10">
            <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-brand-green-700/25 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-brand-red-600/20 blur-[80px]" />
            <p className="relative mx-auto max-w-3xl font-display text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
              Instead of waiting for buyers to discover a listing, UAE Deals is designed around
              reaching relevant community audiences{" "}
              <span className="text-brand-green-400">where people are already active.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}