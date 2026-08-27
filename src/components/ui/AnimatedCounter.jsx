import React, { useEffect, useRef, useState } from "react";

/**
 * Smooth count-up number animation triggered on viewport entry.
 * Respects prefers-reduced-motion.
 */
export function useCountUp(target, { duration = 1200, enabled = true } = {}) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const counted = useRef(false);

  useEffect(() => {
    if (!enabled || !ref.current || counted.current) return;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setValue(target);
      counted.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true;
          const start = performance.now();
          const step = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration, enabled]);

  return { ref, value };
}

/**
 * Animated counter component. Renders a number that counts up from 0.
 * Usage: <AnimatedCounter value={42} suffix="+" />
 */
export default function AnimatedCounter({
  value: target,
  suffix = "",
  prefix = "",
  duration = 1200,
  className = "",
}) {
  const { ref, value } = useCountUp(target, { duration });

  return (
    <span ref={ref} className={className}>
      {prefix}{value.toLocaleString()}{suffix}
    </span>
  );
}
