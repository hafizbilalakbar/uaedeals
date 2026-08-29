import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { footerNav } from "../config/navigation";
import { cn } from "../lib/utils";
import { site } from "../config/site";

/* ═══════════════════════════════════════════════════════════════════
   UAE DEALS — Premium Cinematic Footer
   Single social row at bottom, parallax video, glass overlays,
   Animista animations, zero Pricing, zero disclaimers.
   ═══════════════════════════════════════════════════════════════════ */

// ── Social SVG Icons ─────────────────────────────────────────────
const SOCIAL_ITEMS = [
  { key: "whatsapp",  label: "WhatsApp",    brandColor: "#25D366", url: site.social?.whatsapp || "",  d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" },
  { key: "facebook",  label: "Facebook",    brandColor: "#1877F2", url: site.social?.facebook || "",  d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
  { key: "instagram", label: "Instagram",   brandColor: "#E4405F", url: site.social?.instagram || "", d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
  { key: "x",         label: "X / Twitter",  brandColor: "#FFFFFF", url: site.social?.x || "",         d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { key: "linkedin",  label: "LinkedIn",    brandColor: "#0A66C2", url: site.social?.linkedin || "",  d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
];

// ── Parallax Hook ────────────────────────────────────────────────
function useParallax(speed = 0.2) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!ref.current) { ticking = false; return; }
          const rect = ref.current.getBoundingClientRect();
          const wh = window.innerHeight;
          if (rect.top < wh && rect.bottom > 0) {
            const progress = (wh - rect.top) / (wh + rect.height);
            setOffset(progress * speed * 100);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);

  return { ref, offset };
}

// ═══════════════════════════════════════════════════════════════════
// MAIN FOOTER
// ═══════════════════════════════════════════════════════════════════
// Mobile-collapsible navigation column. Collapses into an accordion on
// small screens (compact, no tall unbroken stacks) and stays a static
// column on lg+ where the 4-column grid applies.
function FooterColumn({ title, links, colIdx }) {
  const [open, setOpen] = useState(true);

  return (
    <nav
      aria-label={`${title} links`}
      className="anim-fade-in-up"
      style={{ animationDelay: `${0.1 + colIdx * 0.08}s` }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mb-2 flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg px-2 py-2 text-left transition-colors hover:bg-white/[0.04] lg:cursor-default lg:justify-start lg:rounded-none lg:bg-transparent lg:p-0 lg:pointer-events-none"
      >
        <span className="flex items-center gap-2.5">
          <span className="h-4 w-[3px] rounded-full bg-gradient-to-b from-brand-green-400 to-brand-green-600" />
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/45">
            {title}
          </h3>
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-white/35 transition-transform duration-300 lg:hidden",
            open ? "rotate-180" : ""
          )}
          aria-hidden="true"
        />
      </button>
      <div className="lg:!block">
        <ul className={cn("space-y-2.5 overflow-hidden px-2 transition-all duration-300 lg:!max-h-none lg:px-0", open ? "max-h-96" : "max-h-0")}>
          {links.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                className="group/link inline-flex items-center text-[13px] font-medium text-white/55 transition-all duration-300 hover:text-white hover:translate-x-0.5"
              >
                <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-brand-green-400/70 after:to-brand-green-500/40 after:transition-all after:duration-300 after:ease-out group-hover/link:after:w-full">
                  {l.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default function Footer() {
  const { ref: footerRef, offset } = useParallax(0.18);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);

  return (
    <footer ref={footerRef} className="relative text-white" style={{ contain: "layout style" }}>

      {/* ━━━ CINEMATIC VIDEO BACKGROUND ━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {!videoError && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoError(true)}
            onLoadedData={() => setVideoReady(true)}
            className="absolute left-0 top-0 h-[130%] w-full object-cover"
            style={{
              transform: `translateY(${-offset}px) scale(1.05)`,
              willChange: "transform",
              transition: "opacity 1.2s ease-out",
              opacity: videoReady ? 1 : 0,
            }}
          >
            <source src="/videos/uae-video.mp4" type="video/mp4" />
          </video>
        )}
        {/* Fallback animated gradient when video fails */}
        <div
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: videoReady ? 0 : 1 }}
        >
          <div className="h-full w-full bg-gradient-to-br from-[#0a0f0c] via-[#0d1a12] to-[#0a0a0a]" />
          <div className="absolute left-[10%] top-[20%] h-96 w-96 rounded-full bg-brand-green-700/8 blur-[150px] animate-pulse" />
          <div className="absolute bottom-[10%] right-[15%] h-72 w-72 rounded-full bg-brand-red-600/6 blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />
        </div>
      </div>

      {/* ━━━ MULTI-LAYER CINEMATIC OVERLAY ━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/45 to-black/70" />
      <div className="absolute inset-0">
        {/* UAE Red accent — top-left */}
        <div className="absolute -left-20 top-0 h-72 w-96 bg-brand-red-600/[0.07] blur-[100px]" />
        {/* UAE Green accent — bottom-right */}
        <div className="absolute -right-20 bottom-20 h-80 w-[28rem] bg-brand-green-600/[0.07] blur-[120px]" />
        {/* Center white accent for depth */}
        <div className="absolute left-1/2 top-1/3 h-48 w-[600px] -translate-x-1/2 bg-white/[0.015] blur-[80px]" />
      </div>

      {/* ━━━ CONTENT ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="relative z-10">

        {/* ── Main Grid: Brand + Navigation ──────────────────── */}
        <div className="shell pt-20 pb-14">
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-12">

            {/* Brand Column */}
            <div className="anim-fade-in-up lg:pr-6">
              <Link to="/" aria-label="UAE Deals home" className="inline-block transition-all duration-300 hover:scale-[1.03]">
                <img
                  src="/brand/logo/uae-deals-footer-logo.svg?v=2"
                  alt="UAE Deals"
                  width={2048}
                  height={682}
                  className="h-12 w-auto max-w-full sm:h-12 md:h-14 lg:h-16"
                  loading="lazy"
                />
              </Link>
              <p className="mt-6 max-w-[260px] text-[13px] leading-relaxed text-white/55">
                {site.shortStatement}
              </p>

              {/* UAE flag accent line */}
              <div className="mt-6 flex items-center gap-0 overflow-hidden rounded-full" aria-hidden="true">
                <span className="h-[3px] w-8 rounded-full bg-brand-red-500/60" />
                <span className="h-[3px] w-2 bg-white/20" />
                <span className="h-[3px] w-2 bg-black/30" />
                <span className="h-[3px] w-8 bg-brand-green-500/60" />
              </div>

              <p className="mt-5 text-[12.5px] leading-relaxed text-white/35 italic">
                Your product. Your price. Your conversation.
              </p>
            </div>

            {/* Navigation Columns — compact accordions on mobile, 4-col grid on lg+ */}
            {Object.entries(footerNav).map(([title, links], colIdx) => (
              <FooterColumn key={title} title={title} links={links} colIdx={colIdx} />
            ))}
          </div>
        </div>

        {/* ── UAE Flag Separator ──────────────────────────────── */}
        <div className="shell">
          <div className="h-px w-full overflow-hidden">
            <div className="flex h-full">
              <div className="w-1/4 bg-gradient-to-r from-brand-red-600/50 to-brand-red-600/10" />
              <div className="w-1/4 bg-white/8" />
              <div className="w-1/4 bg-black/15" />
              <div className="w-1/4 bg-gradient-to-l from-brand-green-600/50 to-brand-green-600/10" />
            </div>
          </div>
        </div>

        {/* ━━━ SOCIAL ROW (single, at bottom) ━━━━━━━━━━━━━━━━━ */}
        <div className="shell py-10">
          <p className="anim-fade-in-up anim-delay-2 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-white/35">
            Connect With Us
          </p>
          <div className="anim-fade-in-up anim-delay-3 mt-6 flex items-center justify-center gap-4 sm:gap-6">
            {SOCIAL_ITEMS.map(({ key, label, brandColor, url, d }, i) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`UAE Deals on ${label}`}
                className="group/s relative flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.02] text-white/40 transition-all duration-400 ease-out hover:border-white/15 hover:bg-white/[0.05] hover:text-white hover:shadow-[0_0_28px_-5px_var(--glow)] hover:scale-110"
                style={{ "--glow": `${brandColor}50`, animationDelay: `${i * 0.06}s` }}
              >
                <span
                  className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover/s:opacity-100"
                  style={{ boxShadow: `0 0 30px -6px ${brandColor}40` }}
                />
                <svg className="relative h-[17px] w-[17px] transition-transform duration-300 group-hover/s:scale-110" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* ━━━ BOTTOM LEGAL BAR ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div className="shell">
          <div className="h-px w-full overflow-hidden">
            <div className="flex h-full">
              <div className="w-1/4 bg-gradient-to-r from-brand-red-600/40 to-brand-red-600/5" />
              <div className="w-1/4 bg-white/5" />
              <div className="w-1/4 bg-black/10" />
              <div className="w-1/4 bg-gradient-to-l from-brand-green-600/40 to-brand-green-600/5" />
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-4 py-7 sm:flex-row">
            <p className="text-[12px] text-white/30">
              &copy; {new Date().getFullYear()} UAE Deals. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-[12px] text-white/30">
              <span className="hidden sm:inline text-white/10">|</span>
              <span className="flex items-center gap-1.5">
                {/* Inline UAE flag icon — matches brand colors */}
                <svg className="relative -mt-px h-[11px] w-[16px] flex-shrink-0 overflow-hidden rounded-[2px]" viewBox="0 0 24 16" aria-hidden="true">
                  <rect x="0" y="0" width="6" height="16" fill="#CE1126" />
                  <rect x="6" y="0" width="18" height="5.33" fill="#00732F" />
                  <rect x="6" y="5.33" width="18" height="5.33" fill="#FFFFFF" />
                  <rect x="6" y="10.67" width="18" height="5.33" fill="#0A0F0C" />
                </svg>
                Built for the UAE Community &amp; Opportunity Network
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
