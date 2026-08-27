import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SearchX, Building2 } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import PageHero from "../../components/ui/PageHero";
import WhatsAppGroupCard from "../../components/WhatsAppGroupCard";
import EmptyState from "../../components/ui/EmptyState";
import Button from "../../components/ui/Button";
import { data } from "../../lib/data";
import { AnalyticsService } from "../../lib/services";
import { usePageMeta } from "../../lib/seo";
import { cn } from "../../lib/utils";

export default function RealEstateGroupsPage() {
  usePageMeta({
    title: "Real Estate Communities | UAE Deals",
    description: "Join UAE property WhatsApp communities — for sale, for rent, off-plan, rooms, commercial and holiday homes.",
  });

  const re = data.getRealEstate();
  const [params] = useSearchParams();
  const [active, setActive] = useState(params.get("type") || "all");
  const [query, setQuery] = useState("");
  const communities = re.communities.filter((c) => c.visible !== false);

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "real-estate-groups" });
  }, []);

  const listingTypes = [
    { id: "all", label: "All", count: communities.length },
    ...re.listingTypes.map((lt) => ({
      id: lt.id,
      label: lt.label,
      count: communities.filter((c) => c.category === lt.label).length,
    })),
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const activeType = re.listingTypes.find((lt) => lt.id === active);
    return communities.filter((c) => {
      const matchType = active === "all" || c.category === activeType?.label;
      const matchQuery = !q || c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [active, query, communities, re.listingTypes]);

  return (
    <>
      <PageHero
        dark
        eyebrow="Real Estate"
        title="UAE Property WhatsApp Communities"
        description="Dedicated property communities for every listing type — join the one that matches how you buy, sell or rent."
      >
        <Button to="/real-estate/advertise" variant="primary" size="lg">
          Advertise a Property
        </Button>
      </PageHero>

      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {listingTypes.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  AnalyticsService.track("real_estate_filter", { type: t.id });
                  setActive(t.id);
                }}
                aria-pressed={active === t.id}
                className={cn(
                  "cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  active === t.id
                    ? "bg-uae-green-gradient text-white shadow-glowGreen"
                    : "border border-ink/10 bg-white text-ink/70 hover:border-brand-green-700/35 hover:text-brand-green-800"
                )}
              >
                {t.label} ({t.count})
              </button>
            ))}
          </div>

          <div className="mx-auto mt-8 w-full max-w-md">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search property communities..."
              className="w-full rounded-full border border-ink/10 bg-white px-5 py-3 text-sm font-medium text-ink shadow-soft outline-none transition-all placeholder:text-ink/35 focus:border-brand-green-700/40 focus:ring-4 focus:ring-brand-green-700/10"
            />
          </div>

          <p className="mt-8 text-center text-sm font-semibold text-ink/45">
            {filtered.length} property community{filtered.length === 1 ? "" : "ies"} shown
          </p>

          {filtered.length > 0 ? (
            <motion.div layout className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((g, i) => (
                  <motion.div
                    key={g.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: [0.21, 0.6, 0.35, 1] }}
                  >
                    <WhatsAppGroupCard group={g} index={i} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-5">
              <EmptyState
                icon={SearchX}
                title="No matching property communities"
                description="Try a different listing type or search term."
                action={<Button to="/real-estate/advertise" variant="outline">Advertise a Property</Button>}
              />
            </div>
          )}

          <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-ink/50">
            <Building2 className="h-4 w-4 text-brand-green-700" aria-hidden="true" />
            Property communities are listed by the admin as they become available.
          </p>
        </div>
      </section>
    </>
  );
}