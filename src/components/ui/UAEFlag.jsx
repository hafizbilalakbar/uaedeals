import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

const STRIPS = 16;

/**
 * Elegant, slowly waving UAE flag.
 * UAE flag: vertical red band (hoist, left 25%), fly split into three
 * equal horizontal bands — green (top), white (middle), black (bottom).
 * Animation pauses automatically for users who prefer reduced motion.
 */
export default function UAEFlag({ className = "", animate = true }) {
  const reduced = useReducedMotion();

  const strips = useMemo(() => {
    const w = 100 / STRIPS;
    return Array.from({ length: STRIPS }, (_, i) => {
      const mid = (i + 0.5) * w;
      const isRed = mid <= 25;
      const background = isRed
        ? "linear-gradient(180deg,#E03A4A,#CE1126 60%,#A80E20)"
        : "linear-gradient(180deg,#00732F 0%,#00732F 33.3%,#FFFFFF 33.3%,#FFFFFF 66.6%,#0A0F0C 66.6%,#0A0F0C 100%)";
      return { left: i * w, width: w + 0.4, background };
    });
  }, []);

  return (
    <div
      className={`relative overflow-hidden rounded-[10%] ${className}`}
      style={{ aspectRatio: "3 / 2", contain: "paint" }}
      aria-hidden="true"
    >
      {strips.map((s, i) => (
        <motion.div
          key={i}
          className="absolute -top-[4%] -bottom-[4%] will-change-transform"
          style={{ left: `${s.left}%`, width: `${s.width}%`, background: s.background }}
          animate={
            animate && !reduced
              ? {
                  y: [0, -2.5, 1.5, -1, 0],
                  rotate: [0, 1.1, -0.7, 0.35, 0],
                }
              : { y: 0, rotate: 0 }
          }
          transition={{
            duration: 6.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.14,
          }}
        />
      ))}
      {/* soft sheen sweeping across the fabric */}
      <div className="flag-sheen animate-shimmer pointer-events-none absolute inset-0 opacity-70" />
      {/* subtle vignette for depth */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_30%,transparent_55%,rgba(0,0,0,0.14)_100%)]" />
    </div>
  );
}