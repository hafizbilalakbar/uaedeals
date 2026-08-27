import React from "react";
import { motion } from "framer-motion";

/**
 * Scroll-reveal wrapper. Animates content into view once.
 * Respects prefers-reduced-motion via MotionConfig reducedMotion="user".
 */
export default function Reveal({
  children,
  delay = 0,
  y = 20,
  scale = false,
  className = "",
  as = "div",
}) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y, scale: scale ? 0.97 : 1 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
