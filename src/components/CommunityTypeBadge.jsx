import React from "react";
import { cn } from "../lib/utils";

const TYPE_META = {
  free: { label: "Free Public", cls: "bg-brand-green-700/10 text-brand-green-800" },
  premium: { label: "Premium", cls: "bg-amber-500/12 text-amber-700" },
  "real-estate": { label: "Real Estate", cls: "bg-brand-red-600/10 text-brand-red-700" },
};

/**
 * Honest community-type badge. "Premium" is a paid-community marker — it is
 * never a guarantee of results or membership levels.
 */
export default function CommunityTypeBadge({ type = "free", className = "" }) {
  const meta = TYPE_META[type] || TYPE_META.free;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
        meta.cls,
        className
      )}
    >
      {meta.label}
    </span>
  );
}