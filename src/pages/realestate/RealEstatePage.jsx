import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Building2, KeyRound, HardHat, LineChart, Briefcase } from "lucide-react";
import PageHero from "../../components/ui/PageHero";
import SectionHeading from "../../components/ui/SectionHeading";
import WhatsAppGroupCard from "../../components/WhatsAppGroupCard";
import Reveal from "../../components/ui/Reveal";
import Button from "../../components/ui/Button";
import { data } from "../../lib/data";
import { AnalyticsService } from "../../lib/services";
import { usePageMeta } from "../../lib/seo";

const sellerIcons = { owner: KeyRound, agent: Briefcase, agency: Building2, developer: HardHat, investor: LineChart };

export default function RealEstatePage() {
  usePageMeta({
    title: "Real Estate Network | UAE Deals",
    description: "A dedicated UAE Real Estate vertical inside UAE Deals — property communities, seller types and advertising packages for the UAE property market.",
  });

  const re = data.getRealEstate();
  const communities = re.communities.filter((c) => c.visible !== false);

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "real-estate" });
  }, []);

  return (
    <>
      <PageHero
        dark
        eyebrow="Real Estate Network"
        title="UAE Property Communities, Built Differently"
        description="A dedicated property vertical inside UAE Deals — focused communities for sales, rentals, off-plan, rooms, commercial and holiday homes."
      >
        <Button to="/real-estate/groups" variant="primary" size="lg">
          Browse Property Communities
          <ArrowUpRight className="h-4.5 w-4.5" aria-hidden="true" />
        </Button>
        <Button to="/real-estate/advertise" variant="outlineDark" size="lg">
          Advertise a Property
        </Button>
      </PageHero>

      {/* Seller types */}
      <section className="bg-white py-20 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Who It's For"
            title="Built for Every Property Seller"
            description="Packages and communities tailored to how you sell property in the UAE."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {re.sellerTypes.map((st, i) => {
              const Icon = sellerIcons[st.id] || Building2;
              return (
                <Reveal key={st.id} delay={Math.min(i * 0.05, 0.3)} className="h-full">
                  <div className="flex h-full flex-col items-center rounded-3xl border border-ink/8 bg-cream/60 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-green-700/30 hover:bg-white hover:shadow-soft">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-uae-green-gradient text-white shadow-glowGreen">
                      <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-[15px] font-bold text-ink">{st.label}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-ink/60">{st.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Listing types */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Listing Types"
            title="Every Way Property Is Listed in the UAE"
            description="From off-plan launches to bed spaces — a dedicated community for each listing type."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {re.listingTypes.map((lt, i) => (
              <Reveal key={lt.id} delay={Math.min(i * 0.04, 0.3)} className="h-full">
                <div className="flex h-full items-start gap-4 rounded-3xl border border-ink/8 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-green-700/30 hover:shadow-lift">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-uae-red-gradient text-white shadow-glowRed">
                    <lt.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-bold text-ink">{lt.label}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink/60">{lt.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Property communities preview */}
      <section className="bg-white py-20 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Property Communities"
            title="Join the Right Property Community"
            description="Category-based property communities where UAE buyers, renters and investors connect."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {communities.slice(0, 6).map((g, i) => (
              <WhatsAppGroupCard key={g.id} group={{ ...g, category: g.category }} index={i} />
            ))}
          </div>
          <Reveal delay={0.08} className="mt-10 text-center">
            <Button to="/real-estate/groups" variant="outline">
              View All Property Communities
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
      </section>

      {/* CTA to advertise */}
      <section className="relative overflow-hidden bg-uae-dark-gradient py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-brand-green-700/25 blur-[120px]" />
        <div className="shell relative">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Ready to Advertise a Property?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/70">
              Pick a Real Estate package, prepare your property details, and submit your advertisement
              through WhatsApp or email — the admin reviews and publishes it in the relevant property
              community.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button to="/real-estate/advertise" variant="primary" size="lg">
                Advertise Your Property
                <ArrowUpRight className="h-4.5 w-4.5" aria-hidden="true" />
              </Button>
              <Button to="/submit-ad?vertical=real-estate" variant="outlineDark" size="lg">
                Start with a Free Entry Package
              </Button>
            </div>
            <p className="mt-6 text-[13px] text-white/45">
              Advertising provides audience reach — it does not guarantee sales, leads or a specific
              number of views.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}