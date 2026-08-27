import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCw } from "lucide-react";
import { offers as defaultOffers } from "../config/offers";
import { AnalyticsService } from "../lib/services";
import { cn } from "../lib/utils";

const ROTATE_MS = 7000;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const fn = (e) => setReduced(e.matches);
    mq.addEventListener?.("change", fn);
    return () => mq.removeEventListener?.("change", fn);
  }, []);
  return reduced;
}

/**
 * Professional rotating offer banner. Rotates through controlled offers,
 * pauses on hover/focus, respects prefers-reduced-motion, and only shows a
 * countdown when an offer has a real future endsAt. Never invents offers.
 */
export default function OfferBanner({ offers = defaultOffers, className = "" }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const reduced = usePrefersReducedMotion();
  const timer = useRef(null);

  const count = offers.length;
  const active = offers[Math.min(index, count - 1)] || null;

  const autoRotate = count > 1 && !paused && !hovering && !reduced;

  useEffect(() => {
    if (!autoRotate) return undefined;
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, ROTATE_MS);
    return () => clearInterval(timer.current);
  }, [autoRotate, count]);

  if (!count) return null;

  const endsAt = active.endsAt ? new Date(active.endsAt).getTime() : null;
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
  const countdown = `${days}d ${hours}h ${mins}m`;

  const track = (label) => AnalyticsService.track("offer_click", { label, index });

  return (
    <div
      className={cn("relative overflow-hidden rounded-3xl border border-ink/8 bg-uae-dark-gradient text-white shadow-soft", className)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setHovering(true)}
      onBlurCapture={() => setHovering(false)}
    >
      <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-brand-green-700/25 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-brand-red-600/20 blur-[90px]" />

      <div className="relative flex min-h-[118px] items-center gap-5 px-6 py-5 sm:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.35, ease: [0.21, 0.6, 0.35, 1] }}
            className="min-w-0 flex-1"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white/85">
              <RotateCw className="h-3 w-3" aria-hidden="true" />
              {active.label}
            </span>
            <p className="mt-2 text-[15px] font-semibold leading-snug text-white sm:text-base">
              {active.text}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {active.href && (
                <Link
                  to={active.href}
                  onClick={() => track(active.label)}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-[13px] font-bold text-brand-green-800 transition-transform hover:scale-[1.03]"
                >
                  {active.cta || "Learn More"}
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
              {hasRealEnd && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
                  Offer ends in {countdown}
                </span>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {count > 1 && (
          <div className="flex shrink-0 flex-col items-center gap-2" aria-label="Offer controls">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? "Play offers" : "Pause offers"}
                aria-pressed={paused}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => (i - 1 + count) % count)}
                aria-label="Previous offer"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % count)}
                aria-label="Next offer"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Offers">
              {offers.map((o, i) => (
                <button
                  key={o.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Offer ${i + 1}: ${o.label}`}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                    i === index ? "w-6 bg-white" : "w-2.5 bg-white/30 hover:bg-white/50"
                  )}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}