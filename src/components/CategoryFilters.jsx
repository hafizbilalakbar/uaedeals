import React from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { categoryFilters } from "../config/categories";

export default function CategoryFilters({ active, onChange, query, onQuery }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categoryFilters.map((f) => {
          const isActive = active === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => onChange(f)}
              aria-pressed={isActive}
              className={`relative cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? "text-white"
                  : "border border-ink/10 bg-white text-ink/70 hover:border-brand-green-700/35 hover:text-brand-green-800"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 rounded-full bg-uae-green-gradient shadow-glowGreen"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{f}</span>
            </button>
          );
        })}
      </div>

      <div className="mx-auto w-full max-w-md">
        <label className="relative block">
          <span className="sr-only">Search UAE Deals communities</span>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink/40"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search UAE Deals communities..."
            className="w-full rounded-full border border-ink/10 bg-white py-3 pl-11 pr-4 text-sm font-medium text-ink shadow-soft outline-none transition-all placeholder:text-ink/35 focus:border-brand-green-700/40 focus:ring-4 focus:ring-brand-green-700/10"
          />
        </label>
      </div>
    </div>
  );
}