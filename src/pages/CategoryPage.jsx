import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Home, LayoutGrid, Sparkles, Megaphone, Users, ShieldCheck, ArrowRight } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import WhatsAppGroupCard from "../components/WhatsAppGroupCard";
import Button from "../components/ui/Button";
import Reveal from "../components/ui/Reveal";
import { data } from "../lib/data";
import { usePageMeta } from "../lib/seo";
import { cn } from "../lib/utils";

const GENERIC_BENEFITS = [
  "Relevant UAE WhatsApp communities for this category",
  "Sellers and buyers who are actually interested",
  "Ads reviewed by the admin before publication",
  "Direct contact between buyer and seller — no commission",
];

const CATEGORY_BENEFITS = {
  "Real Estate": [
    "Property-focused communities for sale, rent and off-plan",
    "Listings reach buyers looking in specific Emirates",
    "Off-plan and commercial coverage for developers and agents",
    "Direct contact with buyers — no brokerage middleman",
  ],
  Cars: [
    "Car and vehicle communities across the Emirates",
    "New, used and bike listings in one place",
    "Reach buyers who are actively searching for vehicles",
    "Direct WhatsApp contact with interested buyers",
  ],
  Mobiles: [
    "Phone and accessory communities for UAE buyers",
    "Reach buyers looking for their next device",
    "Great for new, used and bulk phone listings",
    "Direct contact — no commission on sales",
  ],
};

export default function CategoryPage() {
  const { slug } = useParams();
  const cat = data.getCategory(slug);

  const groups = useMemo(
    () => (cat ? data.getGroupsByCategory(cat.filter).filter((g) => g.visible !== false) : []),
    [cat]
  );

  const re = data.getRealEstate();
  const reCommunities = cat?.id === "real-estate" ? re.communities.filter((g) => g.visible !== false) : [];

  const benefits = CATEGORY_BENEFITS[cat?.name] || GENERIC_BENEFITS;

  usePageMeta({
    title: cat ? `${cat.name} Communities | UAE Deals` : "Category Not Found | UAE Deals",
    description: cat
      ? `Browse ${cat.name} WhatsApp communities in the UAE. ${cat.description}`
      : "This category could not be found.",
    noindex: false,
  });

  if (!cat) {
    return (
      <>
        <PageHero eyebrow="Categories" title="Category Not Found" description="This category doesn't exist or was removed." />
        <section className="bg-cream py-16 sm:py-20">
          <div className="shell">
            <div className="mx-auto max-w-md rounded-[32px] border border-ink/8 bg-white p-10 text-center shadow-soft">
              <h2 className="font-display text-2xl font-extrabold text-ink">Category not found</h2>
              <p className="mt-3 text-sm text-ink/60">Head back to the categories page to keep exploring.</p>
              <div className="mt-6">
                <Button to="/categories" variant="primary">All Categories</Button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  const totalCommunities = groups.length + reCommunities.length;

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-ink/8 bg-white">
        <div className="shell flex flex-wrap items-center gap-1.5 py-4 text-xs font-semibold text-ink/50">
          <Link to="/" className="inline-flex items-center gap-1 hover:text-brand-green-700"><Home className="h-3.5 w-3.5" aria-hidden="true" /> Home</Link>
          <ChevronRight className="h-3.5 w-3.5 text-ink/25" aria-hidden="true" />
          <Link to="/categories" className="inline-flex items-center gap-1 hover:text-brand-green-700"><LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" /> Categories</Link>
          <ChevronRight className="h-3.5 w-3.5 text-ink/25" aria-hidden="true" />
          <span className="min-w-0 break-words text-brand-green-800">{cat.name}</span>
        </div>
      </div>

      <PageHero
        eyebrow="Category"
        title={cat.name}
        description={cat.description}
        image={cat.image}
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="shell">
          {/* Category intro + benefits */}
          <div className="mx-auto mb-14 grid max-w-5xl items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <div className="rounded-[32px] border border-ink/8 bg-white p-6 shadow-soft sm:p-8">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-green-700">
                  <Sparkles className="h-4 w-4" aria-hidden="true" /> {cat.name} on UAE Deals
                </p>
                <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink">
                  Why {cat.name} communities?
                </h2>
                <ul className="mt-5 space-y-3">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm leading-relaxed text-ink/70">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-green-50 text-brand-green-700">
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[32px] bg-uae-green-gradient p-6 text-white shadow-glowGreen sm:p-8">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/80">
                  <Megaphone className="h-4 w-4" aria-hidden="true" /> Got something to sell?
                </p>
                <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight">
                  Post your ad in {cat.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  Choose a package, describe your offer and publish it in the relevant {cat.name} communities.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button
                    to={cat.id === "real-estate" ? "/real-estate/advertise" : `/submit-ad?vertical=${cat.id === "real-estate" ? "real-estate" : "general"}`}
                    variant="light"
                  >
                    {cat.id === "real-estate" ? "Real Estate Packages" : "Post an Ad"}
                    <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                  </Button>
                  <Button to="/advertising" variant="ghost" className="text-white hover:bg-white/10">View packages</Button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Communities */}
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-green-700">Communities</p>
                <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-ink">
                  {totalCommunities} {cat.name} {totalCommunities === 1 ? "community" : "communities"}
                </h2>
              </div>
              <p className="flex items-center gap-1.5 text-xs font-semibold text-ink/50">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                Member numbers are not displayed publicly on this website.
              </p>
            </div>

            {groups.length ? (
              <div className="grid gap-6 md:grid-cols-2">
                {groups.map((g, i) => (
                  <WhatsAppGroupCard key={g.id} group={g} index={i} />
                ))}
                {reCommunities.map((g, i) => (
                  <WhatsAppGroupCard key={g.id} group={g} index={i} />
                ))}
              </div>
            ) : (
              <div className={cn("rounded-[32px] border border-dashed border-ink/15 bg-white p-12 text-center")}>
                <LayoutGrid className="mx-auto h-10 w-10 text-ink/20" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-extrabold text-ink">No communities in this category yet</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm text-ink/55">
                  Communities for {cat.name} are being prepared. Check back soon.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}