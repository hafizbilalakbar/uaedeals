import React, { useEffect, useState, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Megaphone, ChevronRight, ChevronDown, MapPin } from "lucide-react";
import Logo from "./ui/Logo";
import Button from "./ui/Button";
import { data } from "../lib/data";
import { AnalyticsService } from "../lib/services";
import { desktopNav, publicNav } from "../config/navigation";
import { cn } from "../lib/utils";

// NOTE: Mega menu state is managed by PublicLayout. The mega panel renders
// outside <header> to avoid stacking-context z-index conflicts. The header
// receives megaOpen/onToggleMega/megaTriggerRef as props.

const DISMISS_KEY = "uaedeals:announcement-dismissed";

const QUICK_LINKS = [
  { label: "Real Estate", to: "/real-estate" },
  { label: "Communities", to: "/groups" },
  { label: "Categories", to: "/categories" },
  { label: "Advertising", to: "/advertising" },
];

export default function Header({ megaOpen = false, onToggleMega, megaTriggerRef, onHeightChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      return false;
    }
  });
  const headerRef = useRef(null);
  const location = useLocation();
  const promotion = data.getPromotion();
  const emirates = data.getEmirates().filter((e) => e.visible !== false);

  const endsAt = promotion.endsAt ? new Date(promotion.endsAt).getTime() : null;
  const hasRealEnd = Boolean(endsAt && endsAt > Date.now());
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (!hasRealEnd) return undefined;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [hasRealEnd]);

  const remaining = hasRealEnd ? Math.max(0, endsAt - now) : 0;
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const mins = Math.floor((remaining % 3600000) / 60000);
  const secs = Math.floor((remaining % 60000) / 1000);
  const countdown = `${days}d ${hours}h ${mins}m ${secs}s`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Report header height for mega menu positioning
  useEffect(() => {
    if (!headerRef.current || !onHeightChange) return;
    const el = headerRef.current;
    const report = () => onHeightChange(el.getBoundingClientRect().height);
    report();
    const ro = new ResizeObserver(report);
    ro.observe(el);
    return () => ro.disconnect();
  }, [onHeightChange]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const dismiss = () => {
    setDismissed(true);
    try { localStorage.setItem(DISMISS_KEY, "1"); } catch { /* noop */ }
  };

  const navLinkCls = ({ isActive }) =>
    cn(
      "relative rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 ease-out-expo",
      isActive
        ? "bg-brand-green-700/10 text-brand-green-800"
        : "text-ink/65 hover:bg-ink/[0.04] hover:text-ink"
    );

  return (
    <header ref={headerRef} className="sticky top-0 z-50">
      {promotion.enabled && !dismissed && (
        <div className="relative bg-gradient-to-r from-brand-red-700 via-brand-red-600 to-brand-green-700 text-white">
          <div className="shell flex items-center justify-center gap-2.5 py-2 text-center">
            <p className="text-[13px] font-semibold leading-snug sm:text-sm">
              <span className="mr-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                {promotion.label}
              </span>
              <span className="opacity-90">{promotion.text}</span>
              {hasRealEnd ? (
                <span className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-brand-red-700">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red-600 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-red-600" />
                  </span>
                  Offer ends in {countdown}
                </span>
              ) : (
                promotion.active && promotion.limitedTime && (
                  <span className="ml-2 hidden rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-brand-red-700 sm:inline">
                    Limited-time offer
                  </span>
                )
              )}
              {promotion.href && (
                <Link
                  to={promotion.href}
                  onClick={() => AnalyticsService.track("promotion_click", { label: promotion.label })}
                  className="ml-2 inline-flex items-center gap-0.5 font-bold underline-offset-2 hover:underline"
                >
                  {promotion.cta}
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </p>
            <button type="button" onClick={dismiss} aria-label="Dismiss announcement"
              className="ml-1 inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/15 hover:text-white">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className={cn(
        "relative z-[45]",
        scrolled ? "border-b border-ink/8 bg-white/90 shadow-soft backdrop-blur-xl" : "border-b border-transparent bg-white/95 backdrop-blur-md"
      )}>
        <div className="shell flex h-[68px] items-center justify-between gap-4">
          <Link to="/" aria-label="UAE Deals home" className="shrink-0">
            <Logo variant="light" />
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
            {desktopNav.map((item) =>
              item.mega ? (
                <button
                  key={item.to}
                  ref={megaTriggerRef}
                  type="button"
                  onClick={onToggleMega}
                  aria-expanded={megaOpen}
                  aria-controls="explore-mega-menu"
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
                    megaOpen || location.pathname.startsWith("/emirates")
                      ? "bg-brand-green-700/10 text-brand-green-800"
                      : "text-ink/70 hover:bg-ink/5 hover:text-ink"
                  )}
                >
                  {item.label}
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", megaOpen && "rotate-180")} aria-hidden="true" />
                </button>
              ) : (
                <NavLink key={item.to} to={item.to} className={navLinkCls}>
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button to="/advertising" variant="primary" size="sm">
              <Megaphone className="h-4 w-4" aria-hidden="true" />
              Post Your Ad
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/10 bg-white text-ink lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            <div className="mx-3 mt-2 max-h-[calc(100vh-140px)] overflow-y-auto rounded-3xl border border-ink/8 bg-white p-3 shadow-lift">
              <nav className="flex flex-col" aria-label="Mobile">
                <p className="flex items-center gap-1.5 px-4 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-ink/40">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Explore UAE by Emirate
                </p>
                {emirates.map((e) => (
                  <NavLink
                    key={e.id}
                    to={`/emirates/${e.slug}`}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "rounded-2xl px-4 py-2.5 text-[15px] font-semibold transition-all duration-200",
                        isActive ? "bg-brand-green-50 text-brand-green-800" : "text-ink/80 hover:bg-brand-green-50/60 hover:text-brand-green-800 active:scale-[0.98]"
                      )
                    }
                  >
                    {e.name}
                  </NavLink>
                ))}
                <div className="my-2 h-px bg-ink/6" />
                {publicNav.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "rounded-2xl px-4 py-3 text-[15px] font-semibold transition-all duration-200",
                        isActive ? "bg-brand-green-50 text-brand-green-800" : "text-ink/80 hover:bg-brand-green-50/60 hover:text-brand-green-800 active:scale-[0.98]"
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <NavLink
                  to="/how-it-works"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "rounded-2xl px-4 py-3 text-[15px] font-semibold transition-all duration-200",
                      isActive ? "bg-brand-green-50 text-brand-green-800" : "text-ink/80 hover:bg-brand-green-50/60 hover:text-brand-green-800 active:scale-[0.98]"
                    )
                  }
                >
                  How It Works
                </NavLink>
              </nav>
              <div className="mt-2 border-t border-ink/8 p-3">
                <Button to="/advertising" variant="primary" className="w-full" onClick={() => setOpen(false)}>
                  <Megaphone className="h-4 w-4" aria-hidden="true" />
                  Post Your Ad
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

