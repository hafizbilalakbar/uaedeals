import React, { useEffect } from "react";
import { ArrowRight, Info, Zap, Building2 } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import SectionHeading from "../components/ui/SectionHeading";
import PackageCard from "../components/ui/PackageCard";
import Button from "../components/ui/Button";
import Reveal from "../components/ui/Reveal";
import { data } from "../lib/data";
import { AnalyticsService, PaymentService } from "../lib/services";
import { usePageMeta } from "../lib/seo";

export default function ProductAdvertisePage() {
  usePageMeta({
    title: "Product Advertising | UAE Deals",
    description:
      "Product advertising packages for UAE sellers — advertise products through targeted WhatsApp communities.",
  });

  const packages = data.getPackages();
  const active = PaymentService.activePackage("general");
  const activePkg = active?.pkg || null;

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "product-advertise" });
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Product Advertising"
        title="Product Advertising Packages"
        description="Advertise your products through targeted UAE WhatsApp communities — phones, furniture, cars, fashion, services and more."
      />

      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          {activePkg && (
            <div className="mx-auto mb-10 max-w-3xl">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-brand-green-700/25 bg-brand-green-50/70 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-uae-green-gradient text-white shadow-glowGreen">
                    <Zap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-extrabold text-ink">
                      Active Package — {activePkg.name}
                    </p>
                    <p className="text-xs text-ink/55">
                      {Math.max(0, (active.pkg.posts || 0) - (active.purchase.postsUsed || 0))} ad post
                      {Math.max(0, (active.pkg.posts || 0) - (active.purchase.postsUsed || 0)) === 1 ? "" : "s"} remaining
                    </p>
                  </div>
                </div>
                <Button to="/submit-ad?vertical=general" variant="primary" size="sm">
                  Post a Product Ad
                </Button>
              </div>
            </div>
          )}

          <SectionHeading
            eyebrow="Product Packages"
            title="Choose Your Product Package"
            description="Six tiers designed for every level of product advertising — from a single post to maximum exposure across all communities. All packages are under $10."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg, i) => (
              <PackageCard
                key={pkg.id}
                pkg={{ ...pkg, currency: pkg.currency || "USD", unit: pkg.unit || "" }}
                index={i}
              />
            ))}
          </div>

          <Reveal delay={0.08} className="mt-8">
            <p className="mx-auto flex max-w-2xl items-start gap-2.5 rounded-2xl border border-brand-red-600/20 bg-brand-red-50/60 px-5 py-4 text-sm leading-relaxed text-ink/70">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-600" aria-hidden="true" />
              <span>
                Product advertising provides audience reach through the communities. It does
                not guarantee sales, leads, or a specific number of views. Prices are
                configurable by the admin.
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 text-center">
            <Button to="/advertising" variant="outline" size="lg">
              Compare with Real Estate Packages
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
