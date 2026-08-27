import React from "react";
import { Sparkles, ChevronRight, X } from "lucide-react";
import { promotion } from "../config/promotion";

export default function AnnouncementBar({ onDismiss }) {
  if (!promotion.enabled) return null;

  return (
    <div className="relative z-40 bg-gradient-to-r from-brand-red-700 via-brand-red-600 to-brand-green-700 text-white">
      <div className="shell flex items-center justify-center gap-2.5 py-2.5 text-center">
        <Sparkles className="hidden h-4 w-4 shrink-0 sm:block" aria-hidden="true" />
        <p className="text-[13px] font-semibold leading-snug sm:text-sm">
          <span className="mr-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
            {promotion.label}
          </span>
          <span className="opacity-90">{promotion.text}</span>
          {promotion.limitedTime && (
            <span className="ml-2 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-brand-red-700">
              Limited-time offer
            </span>
          )}
          {promotion.href && (
            <a
              href={promotion.href}
              className="ml-2 inline-flex items-center gap-0.5 font-bold underline-offset-2 hover:underline"
            >
              {promotion.cta}
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </p>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss announcement"
            className="ml-1 inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}