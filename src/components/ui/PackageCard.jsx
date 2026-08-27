import React from "react";
import { motion } from "framer-motion";
import { Check, Megaphone, FileText, Users, CalendarDays, Star } from "lucide-react";
import Button from "./Button";
import { data } from "../../lib/data";
import { AnalyticsService } from "../../lib/services";
import { cn } from "../../lib/utils";

const badgeTone = (badge = "") => {
  const b = badge.toUpperCase();
  if (b.includes("BEST VALUE")) return "green";
  if (b.includes("MOST POPULAR")) return "green";
  if (b.includes("BUSINESS")) return "dark";
  return "red";
};

export default function PackageCard({ pkg, index = 0, compact = false, to }) {
  const promotion = data.getPromotion();
  const showPromo = promotion.active && promotion.showOriginalPrice;
  const price = showPromo ? pkg.originalPrice ?? pkg.price : pkg.price;
  const promoActive = showPromo && pkg.originalPrice && pkg.originalPrice > pkg.price;
  const currency = pkg.currency || "$";
  const unit = pkg.unit || "";
  const badge = pkg.badge || (pkg.popular ? "Most Popular" : pkg.recommended ? "Recommended" : "");
  const vertical = String(pkg.id || "").startsWith("re-") ? "real-estate" : "general";
  const target = to || `/checkout?package=${pkg.id}&vertical=${vertical}`;
  const communityLabel = pkg.communityLimit === 0 ? "All relevant" : `${pkg.communityLimit} community${pkg.communityLimit === 1 ? "" : "ies"}`;

  const select = () => {
    AnalyticsService.track("package_select", { packageId: pkg.id, price: pkg.price });
  };

  const stats = [
    { icon: FileText, label: `${pkg.posts || 1} post${pkg.posts === 1 ? "" : "s"}` },
    { icon: Users, label: communityLabel },
    { icon: CalendarDays, label: `${pkg.validityDays || 7}-day window` },
  ];

  return (
    <motion.div
      className={cn(
        "group relative flex h-full flex-col rounded-3xl border transition-all duration-350 ease-out-expo hover:-translate-y-1.5 hover:shadow-premium-lg",
        badge
          ? compact ? "px-5 pt-8 pb-5" : "px-6 pt-10 pb-6"
          : compact ? "p-5" : "p-6",
        badge && badgeTone(badge) === "green"
          ? "border-brand-green-700/30 bg-gradient-to-b from-brand-green-50/90 to-white shadow-soft"
          : badge && badgeTone(badge) === "dark"
            ? "border-ink/25 bg-gradient-to-b from-ink/[0.04] to-white shadow-soft"
            : pkg.popular || pkg.recommended
              ? "border-brand-red-600/25 bg-gradient-to-b from-brand-red-50/80 to-white shadow-soft"
              : "border-ink/8 bg-white shadow-soft"
      )}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.4) }}
    >
      {/* Hover shine */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-green-600/0 to-brand-green-600/0 opacity-0 transition-opacity duration-500 group-hover:opacity-[0.02]" />

      {badge && (
        <span
          className={cn(
            "absolute -top-3 left-5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white transition-shadow duration-300",
            badgeTone(badge) === "green"
              ? "bg-uae-green-gradient shadow-glowGreen group-hover:shadow-lift"
              : badgeTone(badge) === "dark"
                ? "bg-ink text-white"
                : "bg-uae-red-gradient shadow-glowRed group-hover:shadow-lift"
          )}
        >
          {badge}
        </span>
      )}

      <h3 className={cn("relative font-display font-extrabold tracking-tight text-ink transition-colors duration-200 group-hover:text-brand-green-800", compact ? "text-base" : "text-lg")}>{pkg.name}</h3>
      {pkg.bestFor && !compact && <p className="relative mt-1 text-sm leading-relaxed text-ink/55">{pkg.bestFor}</p>}

      <div className="relative mt-5">
        {compact ? (
          <p className="font-display text-2xl font-extrabold text-ink">
            {currency} {price}
            {promoActive && <span className="ml-2 text-sm font-bold text-brand-red-600">{pkg.price}</span>}
            {unit && <span className="ml-1.5 text-xs font-semibold text-ink/45">{unit}</span>}
          </p>
        ) : (
          <p className="flex items-end gap-1.5">
            {promoActive && (
              <span className="mb-1 text-sm font-semibold text-ink/40 line-through">
                {currency} {pkg.originalPrice}
              </span>
            )}
            <span className="text-sm font-semibold text-ink/45">{currency}</span>
            <span className="font-display text-4xl font-extrabold tracking-tight text-ink">{price}</span>
            {unit && <span className="pb-1 text-sm font-semibold text-ink/45">{unit}</span>}
          </p>
        )}
      </div>

      {promoActive && (
        <p className="relative mt-1 inline-flex items-center gap-1 text-xs font-bold text-brand-red-600">
          <Star className="h-3.5 w-3.5" aria-hidden="true" />
          {compact ? "Promotional price" : `Limited-time promotional price — ${Math.round((1 - pkg.price / pkg.originalPrice) * 100)}% off`}
        </p>
      )}

      {!compact && <p className="relative mt-3 text-[13px] leading-relaxed text-ink/60">{pkg.description}</p>}

      <div className={cn("relative mt-5 grid gap-2", compact ? "grid-cols-3" : "grid-cols-3")}>
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-ink/[0.035] px-1 py-2 text-center transition-colors duration-200 group-hover:bg-ink/[0.05]">
            <s.icon className="mx-auto h-4 w-4 text-brand-green-700" aria-hidden="true" />
            <p className="mt-1 text-[11px] font-bold leading-tight text-ink/70">{s.label}</p>
          </div>
        ))}
      </div>

      {compact ? (
        <ul className="relative mt-4 space-y-1.5 border-t border-ink/8 pt-4">
          {pkg.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-start gap-2 text-[13px] leading-snug text-ink/70">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green-700" aria-hidden="true" />
              {f}
            </li>
          ))}
          {pkg.features.length > 3 && (
            <li className="text-[11px] font-bold text-ink/40">+{pkg.features.length - 3} more in the full list</li>
          )}
        </ul>
      ) : (
        <ul className="relative mt-5 flex-1 space-y-2.5 border-t border-ink/8 pt-5">
          {pkg.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-ink/70">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-700" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      )}

      <div className="relative mt-auto">
        <Button
          to={target}
          variant={badge || pkg.popular || pkg.recommended ? "primary" : "outline"}
          size={compact ? "sm" : "md"}
          className="mt-5 w-full"
          onClick={select}
        >
          <Megaphone className="h-4 w-4" aria-hidden="true" />
          {pkg.cta || "Choose Package"}
        </Button>
      </div>
    </motion.div>
  );
}
