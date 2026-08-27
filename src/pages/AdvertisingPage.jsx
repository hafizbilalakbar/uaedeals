import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, Check, BadgeCheck, Building2, Home,
  Car, Smartphone, Laptop, Armchair, Wrench,
  ShoppingBag, Sparkles, Dumbbell, Baby, Tag, LayoutGrid,
  KeyRound, BedDouble, Briefcase, Zap, Clock, Package,
  FileText, Users, CalendarDays,
} from "lucide-react";
import PageHero from "../components/ui/PageHero";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Reveal from "../components/ui/Reveal";
import { data } from "../lib/data";
import { AnalyticsService, PaymentService } from "../lib/services";
import { usePageMeta } from "../lib/seo";
import { cn, formatDate } from "../lib/utils";

const productFlow = [
  { step: "01", title: "Choose Type", text: "Select Product or Real Estate advertising." },
  { step: "02", title: "Select Package", text: "Pick the advertising package that fits your needs." },
  { step: "03", title: "Complete Payment", text: "Pay via bank transfer, SadaPay or crypto and upload proof." },
  { step: "04", title: "Submit Your Ad", text: "After verification, submit your product or property ad for review." },
  { step: "05", title: "Get Published", text: "Once approved, your ad goes live in the relevant community." },
];

export default function AdvertisingPage() {
  usePageMeta({
    title: "Advertising | UAE Deals",
    description:
      "Advertise your products or properties through targeted UAE WhatsApp communities. Product and Real Estate advertising — completely separate, clearly priced.",
  });

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "advertising" });
  }, []);

  const productActive = PaymentService.activePackage("general");
  const reActive = PaymentService.activePackage("real-estate");
  const productPkg = productActive?.pkg || null;
  const rePkg = reActive?.pkg || null;

  return (
    <>
      {/* ═══════════════ HERO ═══════════════ */}
      <PageHero
        dark
        eyebrow="Advertising"
        title="Advertise to the Right UAE Audience"
        description="Promote your products or properties through relevant UAE communities. Choose your advertising type below to get started."
      />

      {/* ═══════════════ PROGRESS INDICATOR ═══════════════ */}
      <section className="relative -mt-6 z-10 pb-2">
        <div className="shell">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center justify-between gap-1 rounded-3xl border border-ink/8 bg-white px-5 py-4 shadow-soft">
              {productFlow.map((s, i) => (
                <React.Fragment key={s.step}>
                  <div className="flex flex-1 flex-col items-center text-center">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-green-700/10 font-display text-xs font-extrabold text-brand-green-700">
                      {s.step}
                    </span>
                    <span className="mt-1.5 hidden text-[11px] font-bold text-ink/60 sm:block">{s.title}</span>
                  </div>
                  {i < productFlow.length - 1 && (
                    <div className="h-px flex-1 bg-ink/10" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ CHOOSE ADVERTISING TYPE ═══════════════ */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Step 1"
            title="What Would You Like to Advertise?"
            description="Choose between Product Advertising and Real Estate Advertising. Each has its own packages, categories and submission flow."
          />

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2">
            {/* Product Advertising Card */}
            <Reveal delay={0.05}>
              <div className="group relative flex h-full flex-col rounded-3xl border border-ink/8 bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-green-700/30 hover:shadow-premium sm:p-10">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-uae-green-gradient text-white shadow-glowGreen transition-shadow duration-300 group-hover:shadow-lift">
                  <Tag className="h-7 w-7" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-xl font-extrabold text-ink">Product Advertising</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/55">
                  Sell products and services through UAE communities — phones, furniture, cars, fashion, electronics and more.
                </p>

                {productPkg && (
                  <div className="mt-4 rounded-2xl border border-brand-green-700/25 bg-brand-green-50/60 p-4">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-brand-green-700" aria-hidden="true" />
                      <p className="text-sm font-bold text-ink">
                        Active: {productPkg.name}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-ink/55">
                      {Math.max(0, productActive.purchase.posts - (productActive.purchase.postsUsed || 0))} post
                      {Math.max(0, productActive.purchase.posts - (productActive.purchase.postsUsed || 0)) === 1 ? "" : "s"} remaining
                      {" · "}
                      {productPkg.validityDays}-day window
                    </p>
                  </div>
                )}

                <div className="mt-auto flex flex-col gap-3 pt-6">
                  {productPkg ? (
                    <>
                      <Button to="/submit-ad?vertical=general" variant="primary" size="md" className="w-full">
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        Submit Product Ad
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                      <Button to="/product-advertise" variant="outline" size="sm" className="w-full">
                        View Product Packages
                      </Button>
                    </>
                  ) : (
                    <Button to="/product-advertise" variant="primary" size="md" className="w-full">
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      View Product Packages
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Real Estate Advertising Card */}
            <Reveal delay={0.1}>
              <div className="group relative flex h-full flex-col rounded-3xl border border-ink/8 bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-red-600/30 hover:shadow-premium sm:p-10">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-uae-red-gradient text-white shadow-glowRed transition-shadow duration-300 group-hover:shadow-lift">
                  <Building2 className="h-7 w-7" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-xl font-extrabold text-ink">Real Estate Advertising</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/55">
                  Promote properties through dedicated RE communities — apartments, villas, rooms, offices, land and commercial.
                </p>

                {rePkg && (
                  <div className="mt-4 rounded-2xl border border-brand-green-700/25 bg-brand-green-50/60 p-4">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-brand-green-700" aria-hidden="true" />
                      <p className="text-sm font-bold text-ink">
                        Active: {rePkg.name}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-ink/55">
                      {Math.max(0, reActive.purchase.posts - (reActive.purchase.postsUsed || 0))} listing
                      {Math.max(0, reActive.purchase.posts - (reActive.purchase.postsUsed || 0)) === 1 ? "" : "s"} remaining
                      {" · "}
                      {rePkg.validityDays}-day window
                    </p>
                  </div>
                )}

                <div className="mt-auto flex flex-col gap-3 pt-6">
                  {rePkg ? (
                    <>
                      <Button to="/submit-ad?vertical=real-estate" variant="red" size="md" className="w-full">
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        Submit Property Ad
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                      <Button to="/real-estate/advertise" variant="outline" size="sm" className="w-full">
                        View Real Estate Packages
                      </Button>
                    </>
                  ) : (
                    <Button to="/real-estate/advertise" variant="red" size="md" className="w-full">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                      View Real Estate Packages
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ HOW IT WORKS ═══════════════ */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-24">
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-brand-green-700/8 blur-[100px]" />
        <div className="shell">
          <SectionHeading
            eyebrow="How It Works"
            title="Your Advertising Journey"
            description="Five simple steps from choosing your type to getting published."
          />
          <div className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {productFlow.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.08} className="h-full">
                <div className="relative flex h-full flex-col rounded-3xl border border-ink/8 bg-cream/40 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-green-700/20 hover:bg-white hover:shadow-soft">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-uae-green-gradient font-display text-sm font-extrabold text-white shadow-glowGreen">
                    {s.step}
                  </span>
                  <h3 className="mt-4 font-display text-[15px] font-bold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink/55">{s.text}</p>
                  {i < productFlow.length - 1 && (
                    <div className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 lg:block">
                      <ArrowRight className="h-5 w-5 text-ink/15" aria-hidden="true" />
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ TRUST CARDS ═══════════════ */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-3">
            {[
              { t: "Admin review & moderation", d: "Every ad is checked against community rules before publication." },
              { t: "Relevant community audience", d: "Ads are published in the category communities where the offer fits." },
              { t: "No fake urgency", d: "Clear prices, honest expectations — no pressure tactics or invented deadlines." },
            ].map((item, i) => (
              <Reveal key={item.t} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col items-center rounded-3xl border border-ink/8 bg-white p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-uae-green-gradient text-white">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-display text-[15px] font-bold text-ink">{item.t}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink/55">{item.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ QUICK LINKS ═══════════════ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="shell text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Ready to Start?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink/55">
            Choose your advertising type, pick a package, and get your ad live in the relevant UAE communities.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button to="/product-advertise" variant="primary" size="lg">
              Product Advertising
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </Button>
            <Button to="/real-estate/advertise" variant="red" size="lg">
              Real Estate Advertising
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </Button>
            <Button to="/my-packages" variant="outline" size="lg">
              My Packages
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
