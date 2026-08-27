import React from "react";
import { MousePointerClick, Users, Megaphone, Handshake } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

const steps = [
  {
    icon: MousePointerClick,
    step: "Step 1",
    title: "Choose Your Category",
    text: "Pick the UAE Deals community that matches what you want to buy or sell.",
  },
  {
    icon: Users,
    step: "Step 2",
    title: "Join the UAE WhatsApp Community",
    text: "Join the relevant category group through WhatsApp and become part of the community.",
  },
  {
    icon: Megaphone,
    step: "Step 3",
    title: "Discover or Promote Products",
    text: "Browse listings or submit your own advertisement to the admin for review.",
  },
  {
    icon: Handshake,
    step: "Step 4",
    title: "Connect Directly & Verify",
    text: "Contact the seller or buyer directly on WhatsApp, verify the deal, and decide for yourself.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-cream py-16 sm:py-20">
      <div className="shell">
        <SectionHeading
          eyebrow="How It Works"
          title="From Community to Deal in 4 Simple Steps"
          description="UAE Deals keeps the process simple — no complicated listings, no waiting around."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="h-full anim-slide-up-fade" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-ink/8 bg-white p-6 shadow-soft transition-all duration-350 ease-out-expo hover:-translate-y-1.5 hover:border-brand-green-700/30 hover:shadow-premium-lg">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-red-600/0 to-brand-green-600/0 opacity-0 transition-opacity duration-500 group-hover:opacity-[0.02]" />
                <span className="absolute right-6 top-6 font-display text-4xl font-extrabold text-ink/[0.06] transition-colors duration-300 group-hover:text-ink/[0.1]">
                  0{i + 1}
                </span>
                <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-uae-red-gradient text-white shadow-glowRed transition-shadow duration-300 group-hover:shadow-lift">
                  <s.icon className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <p className="relative mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-red-700">
                  {s.step}
                </p>
                <h3 className="relative mt-1 font-display text-lg font-extrabold tracking-tight text-ink transition-colors duration-200 group-hover:text-brand-green-800">
                  {s.title}
                </h3>
                <p className="relative mt-1.5 text-sm leading-relaxed text-ink/60">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
