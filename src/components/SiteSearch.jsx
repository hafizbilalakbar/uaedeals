import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Search, MapPin, LayoutGrid, Users, X } from "lucide-react";
import { data } from "../lib/data";
import { AnalyticsService } from "../lib/services";
import { cn } from "../lib/utils";

const RESULT_ICONS = {
  emirate: MapPin,
  category: LayoutGrid,
  community: Users,
};

const EMPTY_POPULAR = [
  { label: "Dubai", to: "/emirates/dubai" },
  { label: "Abu Dhabi", to: "/emirates/abudhabi" },
  { label: "Sharjah", to: "/emirates/sharjah" },
  { label: "Communities", to: "/groups" },
  { label: "Real Estate", to: "/real-estate" },
];

/**
 * Site-wide search: emirates, categories, communities, with grouped live suggestions and keyboard navigation.
 */
export default function SiteSearch({ className = "", placeholder = "Search UAE Deals..." }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(-1);
  const [focused, setFocused] = useState(false);
  const boxRef = useRef(null);
  const inputRef = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const startsWith = (s) => String(s || "").toLowerCase().startsWith(q);
    const includes = (s) => String(s || "").toLowerCase().includes(q);

    const emirates = data
      .getEmirates()
      .filter((e) => e.visible !== false && (startsWith(e.name) || includes(e.tagline)))
      .slice(0, 3)
      .map((e) => ({ type: "emirate", label: e.name, sub: "Emirate", to: `/emirates/${e.slug}` }));

    const categories = data
      .getCategories()
      .filter((c) => startsWith(c.name) || includes(c.description) || includes(c.filter))
      .slice(0, 3)
      .map((c) => ({ type: "category", label: c.name, sub: "Category", to: c.slug ? `/categories/${c.slug}` : "/categories" }));

    const communities = data
      .getVisibleGroups()
      .filter(
        (g) =>
          startsWith(g.name) ||
          includes(g.description) ||
          includes(g.subcategory) ||
          includes(g.emirate)
      )
      .slice(0, 3)
      .map((g) => ({
        type: "community",
        label: g.name,
        sub: `Community · ${g.emirate || "UAE"}`,
        to: `/groups?category=${encodeURIComponent(g.category)}`,
      }));

    return [...emirates, ...categories, ...communities].slice(0, 10);
  }, [query]);

  useEffect(() => {
    const onDown = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const pick = (r) => {
    AnalyticsService.track("site_search", { query });
    AnalyticsService.track("search_select", { type: r.type, label: r.label });
    setOpen(false);
    setQuery("");
    setCursor(-1);
    navigate(r.to);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => (c + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => (c - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = cursor >= 0 ? results[cursor] : results[0];
      if (target) pick(target);
    }
  };

  const showPopular = focused && !query.trim();

  return (
    <div ref={boxRef} className={cn("relative", className)}>
      <label className="relative block">
        <span className="sr-only">Search UAE Deals</span>
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setCursor(-1);
          }}
          onFocus={() => {
            setFocused(true);
            setOpen(true);
          }}
          onBlur={() => setFocused(false)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          className="w-full rounded-full border border-ink/10 bg-white py-4 pl-12 pr-12 text-[15px] font-medium text-ink shadow-soft outline-none transition-all placeholder:text-ink/35 focus:border-brand-green-700/40 focus:ring-4 focus:ring-brand-green-700/10"
          aria-expanded={open}
          aria-haspopup="listbox"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setOpen(true);
              inputRef.current?.focus();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-ink/40 hover:bg-ink/5 hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </label>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label="Search results"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-lift"
          >
            {showPopular ? (
              <div className="p-3">
                <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-ink/40">
                  Popular
                </p>
                <ul>
                  {EMPTY_POPULAR.map((p) => (
                    <li key={p.to}>
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          AnalyticsService.track("site_search", { query: "", popular: p.label });
                          setOpen(false);
                          navigate(p.to);
                        }}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm font-semibold text-ink/80 hover:bg-brand-green-50 hover:text-brand-green-800"
                      >
                        <MapPin className="h-4 w-4 text-brand-green-700" aria-hidden="true" />
                        {p.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : results.length > 0 ? (
              <ul className="max-h-96 overflow-y-auto p-3">
                {results.map((r, i) => {
                  const Icon = RESULT_ICONS[r.type];
                  return (
                    <li key={`${r.type}-${r.label}-${i}`}>
                      <button
                        type="button"
                        onMouseEnter={() => setCursor(i)}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => pick(r)}
                        className={cn(
                          "flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors",
                          i === cursor ? "bg-brand-green-50" : "hover:bg-ink/5"
                        )}
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-green-700/10 text-brand-green-800">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-bold text-ink">{r.label}</span>
                          <span className="block truncate text-xs font-medium text-ink/45">{r.sub}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : query.trim() ? (
              <div className="px-6 py-8 text-center">
                <p className="font-display text-sm font-bold text-ink">No matches for “{query.trim()}”</p>
                <p className="mt-1 text-xs text-ink/50">Try an emirate, category or community.</p>
              </div>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}