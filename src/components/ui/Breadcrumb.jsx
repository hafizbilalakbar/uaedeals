import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

/**
 * Accessible breadcrumb navigation.
 * items: [{ label, to? }] — the last item is the current page.
 * dark: use light text colors for dark backgrounds (hero sections).
 */
export default function Breadcrumb({ items, className = "", dark = false }) {
  const linkCls = dark
    ? "inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
    : "inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-ink/55 transition-colors hover:bg-ink/5 hover:text-ink";

  const linkItemCls = dark
    ? "rounded-full px-2 py-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
    : "rounded-full px-2 py-1 text-ink/55 transition-colors hover:bg-ink/5 hover:text-ink";

  const activeCls = dark
    ? "rounded-full px-2 py-1 text-white"
    : "rounded-full px-2 py-1 text-ink";

  const sepCls = dark ? "h-3.5 w-3.5 text-white/30" : "h-3.5 w-3.5 text-ink/25";

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold">
        <li>
          <Link to="/" className={linkCls}>
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            Home
          </Link>
        </li>
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              <ChevronRight className={sepCls} aria-hidden="true" />
              {item.to && !isLast ? (
                <Link to={item.to} className={linkItemCls}>
                  {item.label}
                </Link>
              ) : (
                <span className={activeCls} aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}