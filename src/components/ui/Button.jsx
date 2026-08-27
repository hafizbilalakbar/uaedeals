import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const variants = {
  primary: "bg-uae-green-gradient text-white shadow-glowGreen hover:shadow-lift",
  red: "bg-uae-red-gradient text-white shadow-glowRed hover:shadow-lift",
  outline: "border border-ink/12 bg-white/70 text-ink backdrop-blur-sm hover:border-brand-green-700/40 hover:text-brand-green-800 hover:shadow-soft",
  outlineDark: "border border-white/20 bg-white/5 text-white backdrop-blur-sm hover:border-white/45 hover:bg-white/10",
  ghost: "text-ink/70 hover:text-brand-green-700 hover:bg-brand-green-700/5",
  ghostDark: "text-white/85 hover:text-white hover:bg-white/10",
  light: "bg-white text-brand-green-800 shadow-glowGreen hover:shadow-lift",
  whatsapp: "bg-[#25D366] text-[#06281A] shadow-[0_8px_28px_-10px_rgba(37,211,102,0.55)] hover:brightness-[1.05]",
};

const sizes = {
  sm: "px-4 py-2 text-sm gap-2",
  md: "px-5 py-2.5 text-[15px] gap-2",
  lg: "px-7 py-3.5 text-base gap-2.5",
};

export default function Button({ to, href, variant = "primary", size = "md", className = "", children, ...rest }) {
  const cls = [
    "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-250 ease-out-expo cursor-pointer whitespace-nowrap",
    variants[variant], sizes[size], className,
  ].join(" ");

  const motionProps = {
    whileHover: { scale: 1.025, y: -1 },
    whileTap: { scale: 0.975 },
    transition: { type: "spring", stiffness: 400, damping: 25 },
  };

  if (to) {
    const MotionLink = motion(Link);
    return (<MotionLink to={to} className={cls} {...motionProps} {...rest}>{children}</MotionLink>);
  }

  return (<motion.a href={href || "#"} className={cls} {...motionProps} {...rest}>{children}</motion.a>);
}
