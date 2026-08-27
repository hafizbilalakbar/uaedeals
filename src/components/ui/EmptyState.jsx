import React from "react";
import { cn } from "../../lib/utils";

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className = "",
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-dashed border-ink/15 bg-white/60 px-6 py-14 text-center",
        className
      )}
    >
      {Icon && (
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ink/5 text-ink/40">
          <Icon className="h-7 w-7" aria-hidden="true" />
        </span>
      )}
      <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
      {description && <p className="mx-auto mt-1 max-w-md text-sm leading-relaxed text-ink/55">{description}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}