import React, { useState, useEffect, useRef, useCallback } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StickyMobileCTA from "../components/StickyMobileCTA";
import { data } from "../lib/data";
import { AnalyticsService } from "../lib/services";
import { cn } from "../lib/utils";

export default function PublicLayout() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(76);
  const megaPanelRef = useRef(null);
  const megaTriggerRef = useRef(null);
  const location = useLocation();
  const emirates = data.getEmirates().filter((e) => e.visible !== false);

  // Close mega menu on route change
  useEffect(() => {
    setMegaOpen(false);
  }, [location.pathname]);

  // Prevent horizontal overflow when mega menu is open
  useEffect(() => {
    if (megaOpen) {
      document.documentElement.classList.add("mega-menu-safe");
    } else {
      document.documentElement.classList.remove("mega-menu-safe");
    }
    return () => document.documentElement.classList.remove("mega-menu-safe");
  }, [megaOpen]);

  // Close mega menu on Escape key
  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  // Close mega menu on click outside (replaces backdrop click handler)
  useEffect(() => {
    if (!megaOpen) return;
    const handleClick = (e) => {
      if (
        megaPanelRef.current && !megaPanelRef.current.contains(e.target) &&
        megaTriggerRef.current && !megaTriggerRef.current.contains(e.target)
      ) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [megaOpen]);

  const toggleMega = useCallback(() => {
    AnalyticsService.track("mega_menu_open");
    setMegaOpen((v) => !v);
  }, []);

  // ── Early mega-menu image discovery ──────────────────────────────────
  // The mega-menu panel only mounts after the user opens it, so its <img>
  // elements are never discovered ahead of time. Prime the browser cache
  // with the SMALL WebP variants BEFORE the menu is opened (only while the
  // page is idle, low priority, and never at initial-paint cost). When the
  // menu finally opens, the thumbnails/grid resolve instantly from cache.
  useEffect(() => {
    const urls = [];
    emirates.forEach((e) => {
      if (!e.image) return;
      const base = e.image.replace(/\.webp$/, "");
      urls.push(`${base}-320w.webp`, `${base}-768w.webp`);
    });
    let cancelled = false;
    const prime = () => {
      if (cancelled) return;
      urls.forEach((u) => {
        try {
          fetch(u, { priority: "low", cache: "force-cache" }).catch(() => {});
        } catch {
          /* low-priority best-effort priming */
        }
      });
    };
    const id =
      window.requestIdleCallback
        ? window.requestIdleCallback(prime, { timeout: 2500 })
        : setTimeout(prime, 1200);
    return () => {
      cancelled = true;
      if (window.requestIdleCallback) window.cancelIdleCallback(id);
      else clearTimeout(id);
    };
  }, [emirates]);

  return (
    <div className={cn("relative min-h-screen overflow-x-clip bg-surface", megaOpen && "z-[55]")}>
      <Header megaOpen={megaOpen} onToggleMega={toggleMega} megaTriggerRef={megaTriggerRef} onHeightChange={setHeaderHeight} />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <StickyMobileCTA />

      {/* ================================================================
          MEGA MENU PANEL — Rendered OUTSIDE <header> to escape its
          stacking context. Positioned relative to the layout wrapper
          so z-[60] works above header at z-50.
          No backdrop needed — panel shadow provides visual separation.
          Click-outside handled via document listener + refs.
      ================================================================ */}
      <div className="hidden lg:block">
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              key="mega-panel"
              ref={megaPanelRef}
              id="explore-mega-menu"
              role="menu"
              initial={{ opacity: 0, y: -8, scaleY: 0.98 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={{ opacity: 0, y: -6, scaleY: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed left-0 right-0 z-[60] mx-auto w-screen max-w-[1200px] overflow-hidden rounded-b-2xl border border-ink/8 border-t-0 shadow-mega-menu"
              style={{ top: headerHeight, background: "linear-gradient(180deg, #ffffff 0%, #fbfdfb 100%)" }}
            >
              {/* Subtle top accent line */}
              <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-brand-green-600/25 to-transparent" />
              <div className="px-6 py-5 lg:grid lg:grid-cols-[420px_1fr] lg:gap-6">
                <div>
                  {emirates.length > 0 && (
                    <PremiumEmirateFeatureSlider emirates={emirates} megaOpen={megaOpen} />
                  )}
                </div>
                <div className="flex flex-col">
                  <EmiratePremiumGrid emirates={emirates} megaOpen={megaOpen} setMegaOpen={setMegaOpen} />
                  <div className="mt-auto border-t border-ink/8 pt-3">
                    <a
                      href="/emirates"
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-green-700 transition-all duration-200 hover:text-brand-green-600 hover:gap-2"
                    >
                      Explore All Emirates
                      <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ── Helper ──────────────────────────────────────────────────────
function useEmirateCommunityCount(slug) {
  return data.getVisibleGroups().filter(
    (g) => g.emirate === slug || g.emirate === "uae"
  ).length;
}

// ── Premium Emirate Feature Slider ──────────────────────────────
// Auto-rotates every 4 s, pauses on hover/interaction, smooth cross-fade + scale.
function PremiumEmirateFeatureSlider({ emirates, megaOpen }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [pausedByUser, setPausedByUser] = useState(false);
  const timerRef = useRef(null);
  const pauseTimeoutRef = useRef(null);

  const active = emirates[activeIdx] || emirates[0];
  const communityCount = useEmirateCommunityCount(active.slug);

  // Auto-rotation — single clean timer, no stacking
  useEffect(() => {
    if (!megaOpen || isHovering || pausedByUser) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }
    timerRef.current = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % emirates.length);
    }, 4000);
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [megaOpen, isHovering, pausedByUser, emirates.length]);

  // Cleanup pause timeout on unmount
  useEffect(() => {
    return () => {
      if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    };
  }, []);

  const jumpTo = useCallback((idx) => {
    setActiveIdx(idx);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPausedByUser(true);
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    pauseTimeoutRef.current = setTimeout(() => setPausedByUser(false), 8000);
  }, []);

  return (
    <div
      className="flex flex-col gap-3"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Featured image with cross-fade + scale */}
      <div className="relative h-[220px] overflow-hidden rounded-xl border border-ink/10 shadow-sm sm:h-[260px]">
        {emirates.map((e, i) => {
          const isActive = i === activeIdx;
          return (
            <div
              key={e.slug}
              className="absolute inset-0"
              style={{
                opacity: isActive ? 1 : 0,
                transform: isActive ? "scale(1)" : "scale(1.06)",
                transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
                pointerEvents: "none",
              }}
            >
              {e.image ? (
                <img
                  src={e.image}
                  srcSet={e.srcSet}
                  sizes="(min-width: 1024px) 420px, 90vw"
                  alt={e.name}
                  loading={i === activeIdx ? "eager" : "lazy"}
                  fetchpriority={i === activeIdx ? "high" : "auto"}
                  decoding="async"
                  className="h-full w-full object-cover"
                  onError={(ev) => {
                    ev.target.style.display = "none";
                  }}
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-brand-green-100 to-brand-red-50" />
              )}
            </div>
          );
        })}

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex flex-col justify-end p-4"
          >
            <h2 className="mega-slider-title mb-0.5">
              {active.name}
            </h2>
            <p className="mega-slider-desc mb-2.5 line-clamp-2">
              {active.positioning?.split(".")[0]}
            </p>
            <div className="flex items-center gap-3">
              <span className="mega-slider-meta">
                {communityCount} Communities
              </span>
              <a
                href={`/emirates/${active.slug}`}
                className="mega-slider-cta"
                onClick={() => AnalyticsService.track("mega_emirate_click", { emirate: active.slug })}
              >
                Explore {active.name}
                <ChevronRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dot indicators */}
      <div className="flex items-center justify-center gap-1.5">
        {emirates.map((e, i) => (
          <button
            key={e.slug}
            type="button"
            onClick={() => jumpTo(i)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === activeIdx
                ? "w-5 bg-brand-green-700"
                : "w-1.5 bg-ink/20 hover:bg-ink/40"
            )}
            aria-label={`Show ${e.name}`}
          />
        ))}
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
        {emirates.map((e, i) => {
          const isSelected = i === activeIdx;
          return (
            <button
              key={e.slug}
              type="button"
              onClick={() => jumpTo(i)}
              className={cn(
                "group relative h-11 w-14 flex-shrink-0 overflow-hidden rounded-lg border transition-all sm:h-12 sm:w-16",
                isSelected
                  ? "border-brand-green-600 ring-1 ring-brand-green-600/30"
                  : "border-ink/10 hover:border-ink/25 opacity-80 hover:opacity-100"
              )}
            >
              {e.image ? (
                <img
                  src={e.image}
                  srcSet={e.srcSet}
                  sizes="64px"
                  alt={e.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-110"
                  onError={(ev) => {
                    ev.target.style.display = "none";
                  }}
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-brand-green-100 to-brand-red-50" />
              )}
              <span className="absolute inset-x-0 bottom-0 bg-black/70 py-px text-center text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                {e.name.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Emirate Navigation Grid ─────────────────────────────────────
// Compact 2-col rows, each with image, name, count, arrow.
function EmiratePremiumGrid({ emirates, megaOpen, setMegaOpen }) {
  return (
    <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
      {emirates.map((e, i) => {
        const count = useEmirateCommunityCount(e.slug);
        const isActive = useLocation().pathname === `/emirates/${e.slug}`;
        return (
          <a
            key={e.id}
            href={`/emirates/${e.slug}`}
            onClick={() => setMegaOpen(false)}
            className={cn(
              "mega-grid-item group relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5",
              "anim-tilt-in",
              isActive
                ? "bg-brand-green-50 border border-brand-green-200 shadow-sm"
                : "border border-transparent hover:bg-brand-green-50/50 hover:border-brand-green-200/60 hover:shadow-sm"
            )}
            style={{ animationDelay: `${i * 0.04}s` }}
          >
            {/* Hover glow overlay — subtle green tint */}
            <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-brand-green-600/0 via-brand-green-500/0 to-brand-green-600/0 transition-all duration-300 group-hover:from-brand-green-600/[0.04] group-hover:via-brand-green-500/[0.02] group-hover:to-transparent" />
            <div className={cn(
              "relative h-11 w-11 flex-shrink-0 overflow-hidden rounded-lg border bg-cream transition-all duration-300",
              isActive ? "border-brand-green-300 shadow-sm" : "border-ink/10 group-hover:border-brand-green-400/50 group-hover:shadow-sm"
            )}>
              {e.image ? (
                <img
                  src={e.image}
                  srcSet={e.srcSet}
                  sizes="44px"
                  alt={e.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-110"
                  onError={(ev) => {
                    ev.target.style.display = "none";
                    ev.target.parentElement.classList.add("bg-gradient-to-br", "from-brand-green-100", "to-brand-red-50");
                  }}
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-brand-green-100 to-brand-red-50" />
              )}
            </div>
            <div className="relative min-w-0 flex-1">
              <h3 className="mega-grid-name">
                {e.name}
              </h3>
              <p className="mega-grid-count mt-px line-clamp-1">
                {count} Communities
              </p>
            </div>
            <ChevronRight
              className="mega-grid-arrow"
              aria-hidden="true"
            />
          </a>
        );
      })}
    </div>
  );
}
