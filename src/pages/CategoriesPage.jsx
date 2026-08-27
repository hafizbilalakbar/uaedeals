import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Search, Users, X } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { data } from "../lib/data";
import { AnalyticsService } from "../lib/services";
import { usePageMeta } from "../lib/seo";
import { cn } from "../lib/utils";

export default function CategoriesPage() {
  usePageMeta({
    title: "Categories | UAE Deals",
    description: "Explore UAE Deals by category — Real Estate, Cars, Mobiles, Electronics, Furniture and more.",
  });

  const [query, setQuery] = useState("");
  const categories = data.getCategories();
  const re = data.getRealEstate();

  const withCounts = useMemo(
    () =>
      categories
        .map((cat) => {
          let count = data.getGroupsByCategory(cat.filter).filter((g) => g.visible !== false).length;
          if (cat.id === "real-estate") count += re.communities.filter((g) => g.visible !== false).length;
          return { ...cat, communityCount: count };
        })
        .sort((a, b) => b.communityCount - a.communityCount),
    [categories, re.communities]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return withCounts;
    return withCounts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.subcategories.some((s) => s.toLowerCase().includes(q))
    );
  }, [withCounts, query]);

  const totalCommunities = withCounts.reduce((sum, c) => sum + c.communityCount, 0);

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "categories" });
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Categories"
        title="Find Your Community by Category"
        description={`Every UAE Deals WhatsApp community is organized around a category, so the right offers reach the right audience — ${totalCommunities} communities across ${withCounts.length} categories.`}
      />

      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Browse"
            title="All UAE Deals Categories"
            description="Search for a category, then explore its communities on the category page."
          />

          <div className="mx-auto mt-8 max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink/35" aria-hidden="true" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search categories… e.g. cars, property, phones"
                aria-label="Search categories"
                className="w-full rounded-full border border-ink/10 bg-white py-3.5 pl-11 pr-11 text-sm font-medium text-ink shadow-soft outline-none transition-all placeholder:text-ink/35 focus:border-brand-green-700/40 focus:ring-4 focus:ring-brand-green-700/10"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {filtered.length ? (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((cat, i) => (
                <Reveal key={cat.id} delay={Math.min(i * 0.04, 0.3)} className="h-full">
                  <Link
                    to={`/categories/${cat.slug || cat.id}`}
                    className="group flex h-full flex-col rounded-3xl border border-ink/8 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-green-700/35 hover:shadow-lift"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-uae-green-gradient text-white shadow-glowGreen">
                        <span className="text-lg" aria-hidden="true">#</span>
                      </span>
                      <ArrowUpRight
                        className="h-5 w-5 text-ink/20 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-green-700"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-extrabold tracking-tight text-ink">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink/60">{cat.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {cat.subcategories.slice(0, 3).map((s) => (
                        <span key={s} className="rounded-full bg-ink/5 px-2.5 py-1 text-[11px] font-semibold text-ink/55">
                          {s}
                        </span>
                      ))}
                      {cat.subcategories.length > 3 && (
                        <span className="rounded-full bg-ink/5 px-2.5 py-1 text-[11px] font-semibold text-ink/40">
                          +{cat.subcategories.length - 3}
                        </span>
                      )}
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-ink/8 pt-4">
                      <span className={cn("inline-flex items-center gap-1.5 text-xs font-bold", cat.communityCount ? "text-brand-green-800" : "text-ink/40")}>
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        {cat.communityCount || "No"} community{cat.communityCount === 1 ? "" : "ies"}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-green-800">
                        Explore
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-10 max-w-md rounded-[32px] border border-dashed border-ink/15 bg-white p-12 text-center">
              <Search className="mx-auto h-10 w-10 text-ink/20" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg font-extrabold text-ink">No categories match “{query}”</h3>
              <p className="mt-2 text-sm text-ink/55">Try a different keyword, or browse all categories.</p>
              <div className="mt-5">
                <button
                  onClick={() => setQuery("")}
                  className="cursor-pointer rounded-full border border-ink/12 bg-white px-6 py-2.5 text-sm font-semibold text-ink transition-all hover:border-brand-green-700/40 hover:text-brand-green-800"
                >
                  Clear search
                </button>
              </div>
            </div>
          )}

          <div className="mt-12 text-center">
            <Button to="/advertising" variant="primary" size="lg">
              Can't find your category? Post your ad anyway
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}