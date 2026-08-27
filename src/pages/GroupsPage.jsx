import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SearchX, Sparkles, Search, ShieldCheck, Users, Heart } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import PageHero from "../components/ui/PageHero";
import WhatsAppGroupCard from "../components/WhatsAppGroupCard";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import { data } from "../lib/data";
import { AnalyticsService } from "../lib/services";
import { usePageMeta } from "../lib/seo";
import { cn } from "../lib/utils";

const TYPE_SECTIONS = [
  { id: "free", title: "Free Public Communities", sub: "Category-based communities where UAE buyers and sellers connect — free to join." },
  { id: "real-estate", title: "Real Estate Communities", sub: "Property buying, selling and rental communities by emirate." },
  { id: "premium", title: "Premium Communities", sub: "Focused premium networks for professionals. Premium is a paid-community marker — never a guarantee of results." },
];

const TYPE_CHIPS = [
  { id: "all", label: "All" },
  { id: "free", label: "Free Public" },
  { id: "premium", label: "Premium" },
  { id: "real-estate", label: "Real Estate" },
];

export default function GroupsPage() {
  usePageMeta({
    title: "UAE Deals Communities | Free, Premium & Real Estate",
    description: "Browse UAE Deals communities by type — Free Public, Premium and Real Estate — and by emirate.",
  });

  const [params] = useSearchParams();
  const initialType = params.get("type") || "all";
  const [typeFilter, setTypeFilter] = useState(initialType === "premium" ? "premium" : "all");
  const [emirate, setEmirate] = useState("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "groups" });
    const t = params.get("type");
    if (t && ["free", "premium", "real-estate"].includes(t)) setTypeFilter(t);
  }, [params]);

  const emirates = data.getEmirates().filter((e) => e.visible !== false);
  const groups = data.getVisibleGroups();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups.filter((g) => {
      const matchEmirate = emirate === "all" || g.emirate === emirate || g.emirate === "uae";
      const matchQuery =
        !q ||
        g.name.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        (g.tags || []).some((t) => t.toLowerCase().includes(q)) ||
        g.subcategory?.toLowerCase().includes(q);
      return matchEmirate && matchQuery;
    });
  }, [emirate, query, groups]);

  const byType = (type) => filtered.filter((g) => g.communityType === type);

  const onType = (id) => {
    AnalyticsService.track("community_type_filter", { type: id });
    setTypeFilter(id);
  };
  const onEmirate = (id) => {
    AnalyticsService.track("community_emirate_filter", { emirate: id });
    setEmirate(id);
  };

  const sections = typeFilter === "all" ? TYPE_SECTIONS : TYPE_SECTIONS.filter((s) => s.id === typeFilter);

  return (
    <>
      <PageHero
        eyebrow="Communities"
        title="The UAE Community & Opportunity Network"
        description="Free, premium and real-estate communities — organized by emirate so you always know where you're connecting."
      />

      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          {/* Community type chips */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {TYPE_CHIPS.map((c) => (
              <Chip key={c.id} active={typeFilter === c.id} onClick={() => onType(c.id)} label={c.label} />
            ))}
          </div>

          {/* Emirate chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <Chip active={emirate === "all"} onClick={() => onEmirate("all")} label="All Emirates" />
            {emirates.map((e) => (
              <Chip key={e.id} active={emirate === e.slug} onClick={() => onEmirate(e.slug)} label={e.name} />
            ))}
          </div>

          {/* Search */}
          <div className="mx-auto mt-6 w-full max-w-md">
            <label className="relative block">
              <span className="sr-only">Search communities</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink/40" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search communities..."
                className="w-full rounded-full border border-ink/10 bg-white py-3 pl-11 pr-4 text-sm font-medium text-ink shadow-soft outline-none transition-all placeholder:text-ink/35 focus:border-brand-green-700/40 focus:ring-4 focus:ring-brand-green-700/10"
              />
            </label>
          </div>

          {/* Sections */}
          <div className="mt-12 space-y-16">
            {sections.map((section) => {
              const list = byType(section.id);
              const isPremium = section.id === "premium";
              const hasAny = list.length > 0;

              return (
                <section key={section.id} id={section.id} aria-labelledby={`sec-${section.id}`}>
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 id={`sec-${section.id}`} className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                        {section.title}
                      </h2>
                      <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink/55">{section.sub}</p>
                    </div>
                    <span className="rounded-full bg-ink/5 px-3.5 py-1.5 text-xs font-bold text-ink/55">
                      {list.length} communit{list.length === 1 ? "y" : "ies"}
                    </span>
                  </div>

                  {hasAny ? (
                    <motion.div layout className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      <AnimatePresence mode="popLayout">
                        {list.map((g, i) => (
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
                    <div className="mt-6">
                      <EmptyState
                        icon={SearchX}
                        title={`No ${section.title.toLowerCase()} yet`}
                        description="Try a different emirate or filter — or contact the admin to start this community."
                        action={
                          emirate !== "all" || query ? (
                            <Button
                              variant="outline"
                              onClick={() => {
                                setEmirate("all");
                                setQuery("");
                              }}
                            >
                              Clear Filters
                            </Button>
                          ) : undefined
                        }
                      />
                    </div>
                  )}

                  {isPremium && <WhyPremiumBand />}
                </section>
              );
            })}

            {filtered.length === 0 && (
              <div className="mt-12">
                <EmptyState
                  icon={SearchX}
                  title="No matching communities"
                  description="Try different filters or a different search term."
                  action={<Button variant="outline" onClick={() => { setEmirate("all"); setQuery(""); setTypeFilter("all"); }}>Reset All Filters</Button>}
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function WhyPremiumBand() {
  return (
    <div className="mt-8 overflow-hidden rounded-3xl bg-uae-dark-gradient p-7 text-white sm:p-9">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h3 className="flex items-center gap-2 font-display text-xl font-extrabold sm:text-2xl">
            <Sparkles className="h-5 w-5 text-brand-green-400" aria-hidden="true" />
            Why join a premium community?
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
            Premium communities are focused networks for professionals and businesses that want more
            organization and fewer distractions. Premium is a marker of how the community is run — it is
            never a promise of members, leads, sales or results.
          </p>
        </div>
        <ul className="space-y-3">
          {[
            { icon: ShieldCheck, text: "Professionally run, reviewed by the admin" },
            { icon: Users, text: "Focused on a specific emirate, industry or role" },
            { icon: Heart, text: "Better fit for active communities" },
          ].map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3 text-sm font-medium text-white/80">
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-400" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Chip({ active, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex cursor-pointer items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors",
        active
          ? "bg-uae-green-gradient text-white shadow-glowGreen"
          : "border border-ink/10 bg-white text-ink/70 hover:border-brand-green-700/35 hover:text-brand-green-800"
      )}
    >
      {label}
    </button>
  );
}