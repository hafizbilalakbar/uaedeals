import React from "react";

/**
 * UAE Deals brand mark — a modern, minimal mark combining a chat-bubble
 * silhouette with subtle UAE flag stripes. Not affiliated with the
 * UAE Government or WhatsApp.
 */
export function LogoMark({ className = "h-9 w-9" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="uae-logo-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B1A12" />
          <stop offset="1" stopColor="#07110C" />
        </linearGradient>
        <linearGradient id="uae-logo-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#CE1126" />
          <stop offset="0.5" stopColor="#000000" />
          <stop offset="1" stopColor="#00732F" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="14" fill="url(#uae-logo-tile)" />
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="14"
        stroke="url(#uae-logo-ring)"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      <g>
        <rect x="10" y="13" width="24" height="20" rx="6" fill="#FFFFFF" />
        <rect x="10" y="13" width="6" height="20" rx="3" fill="#CE1126" />
        <path d="M16 17.6h18" stroke="#000000" strokeWidth="2.4" />
        <rect x="16" y="25" width="18" height="8" fill="#00732F" />
        <circle cx="34.5" cy="18.5" r="2.6" fill="#CE1126" />
        <path d="M30 33.5c0-2 1.6-3.4 3.4-3.4h1.6v6h-1.6c-1.8 0-3.4-1-3.4-2.6Z" fill="#FFFFFF" transform="translate(-1,-2)" />
      </g>
    </svg>
  );
}

/**
 * Full UAE Deals logo (mark + wordmark).
 * variant: "dark" renders light text (for dark backgrounds), "light" renders
 * dark text (for light backgrounds).
 */
export default function Logo({
  variant = "dark",
  className = "",
  markClassName = "h-9 w-9",
  onClick,
}) {
  const word =
    variant === "dark"
      ? {
          uae: "text-white",
          deals: "bg-gradient-to-r from-brand-green-400 to-brand-green-600 bg-clip-text text-transparent",
          dot: "bg-brand-red-500",
        }
      : {
          uae: "text-ink",
          deals: "bg-gradient-to-r from-brand-green-700 to-brand-green-600 bg-clip-text text-transparent",
          dot: "bg-brand-red-600",
        };

  return (
    <span
      className={`group inline-flex items-center gap-2.5 select-none ${className}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      aria-label="UAE Deals — home"
    >
      <LogoMark className={`${markClassName} transition-transform duration-300 ease-out-expo group-hover:scale-[1.04]`} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[19px] font-extrabold tracking-tight">
          <span className={word.uae}>UAE</span>
          <span className={`${word.dot} mx-[3px] inline-block h-[7px] w-[7px] rounded-full align-[2px] transition-transform duration-300 group-hover:scale-110`} />
          <span className={word.deals}>Deals</span>
        </span>
        <span
          className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] ${
            variant === "dark" ? "text-white/50" : "text-ink/45"
          }`}
        >
          Buy &amp; Sell Community
        </span>
      </span>
    </span>
  );
}
