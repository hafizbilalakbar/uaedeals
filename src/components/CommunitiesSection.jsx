import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import CategoryFilters from "./CategoryFilters";
import WhatsAppGroupCarousel from "./WhatsAppGroupCarousel";
import WhatsAppGroupCard from "./WhatsAppGroupCard";
import Button from "./ui/Button";
import { data } from "../lib/data";

export default function CommunitiesSection() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const groups = data.getVisibleGroups();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups.filter((g) => {
      const matchCat = active === "All" || g.category === active;
      const matchQuery =
        !q || g.name.toLowerCase().includes(q) || g.description.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [active, query, groups]);

  const onCategorySelect = (category) => setActive(category);

  return (
    <section id="communities" className="relative bg-cream py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-green-700/25 to-transparent" />
      <div className="shell">
        <SectionHeading
          eyebrow="WhatsApp Communities"
          title="Explore UAE Deals WhatsApp Communities"
          description="Join the categories that match what you buy, sell, or promote."
        />

        <div className="mt-8">
          <CategoryFilters active={active} onChange={setActive} query={query} onQuery={setQuery} />
        </div>

        <div className="mt-8">
          <WhatsAppGroupCarousel activeCategory={active} onSelect={onCategorySelect} />
        </div>

        <div className="mt-10">
          <p className="mb-5 text-center text-sm font-semibold text-ink/45">
            {active === "All" && !query.trim()
              ? `${groups.length} UAE Deals WhatsApp communities`
              : `${filtered.length} community${filtered.length === 1 ? "" : "ies"} matching your selection`}
          </p>

          {filtered.length > 0 ? (
            <motion.div
              layout
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {filtered.slice(0, 8).map((g, i) => (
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
            <div className="rounded-3xl border border-dashed border-ink/15 bg-white/60 px-6 py-14 text-center">
              <p className="font-display text-lg font-bold text-ink">No matching communities</p>
              <p className="mt-1 text-sm text-ink/55">
                Try a different category or search term — or contact the admin to start a new community.
              </p>
            </div>
          )}

          <div className="mt-6 text-center">
            <Button to="/groups" variant="outline">
              Browse All Communities
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}