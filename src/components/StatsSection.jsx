import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import Reveal from "./ui/Reveal";
import { stats } from "../config/stats";

function CountUp({ value, duration = 1200 }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const started = useRef(false);

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(Math.round(eased * value));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration, reduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
    </span>
  );
}

/**
 * Statistics section — shows ONLY verified values from config/stats.js.
 * Hides entirely when no verified data exists.
 */
export default function StatsSection() {
  const metrics = stats.metrics.filter((m) => Number(m.value) > 0);
  if (metrics.length === 0) return null;

  return (
    <section className="relative bg-white py-20 sm:py-24">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-ink/8 bg-cream/70 px-6 py-10 sm:px-10">
            <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-green-700/10 blur-3xl" />
            <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((m) => (
                <div key={m.label} className="text-center">
                  <p className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                    <CountUp value={Number(m.value)} />
                  </p>
                  <p className="mt-2 flex items-center justify-center gap-1.5 text-sm font-bold text-ink/60">
                    <BadgeCheck className="h-4 w-4 text-brand-green-700" aria-hidden="true" />
                    {m.label}
                  </p>
                  {m.source && <p className="mt-1 text-xs text-ink/40">{m.source}</p>}
                </div>
              ))}
            </div>
            <p className="relative mt-8 text-center text-sm font-semibold tracking-wide text-ink/50">
              {stats.trustStatement}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}