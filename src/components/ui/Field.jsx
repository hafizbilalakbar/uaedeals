import React from "react";
import { cn } from "../../lib/utils";

const base =
  "w-full rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm font-medium text-ink shadow-soft outline-none transition-all placeholder:text-ink/35 focus:border-brand-green-700/40 focus:ring-4 focus:ring-brand-green-700/10";

export function Field({ label, htmlFor, hint, error, children, className = "" }) {
  return (
    <div className={className}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="mb-1.5 block text-[13px] font-bold text-ink"
        >
          {label}
        </label>
      )}
      {children}
      {hint && !error && <p className="mt-1.5 text-xs leading-relaxed text-ink/45">{hint}</p>}
      {error && <p className="mt-1.5 text-xs font-semibold text-brand-red-600">{error}</p>}
    </div>
  );
}

export function Input({ id, className = "", invalid = false, ...rest }) {
  return (
    <input
      id={id}
      className={cn(
        base,
        invalid ? "border-brand-red-500/50 focus:border-brand-red-500/50 focus:ring-brand-red-500/10" : "",
        className
      )}
      {...rest}
    />
  );
}

export function Select({ id, className = "", invalid = false, children, ...rest }) {
  return (
    <select
      id={id}
      className={cn(
        base,
        "cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23556666%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpolyline points=%226 9 12 15 18 9%22/%3E%3C/svg%3E')] bg-[right_1rem_center] bg-no-repeat pr-10",
        invalid ? "border-brand-red-500/50" : "",
        className
      )}
      {...rest}
    >
      {children}
    </select>
  );
}

export function Textarea({ id, className = "", invalid = false, ...rest }) {
  return (
    <textarea
      id={id}
      className={cn(base, "min-h-[120px] resize-y", invalid ? "border-brand-red-500/50" : "", className)}
      {...rest}
    />
  );
}

export function Toggle({ id, checked, onChange, label, hint, className = "" }) {
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div>
        {label && <label htmlFor={id} className="block text-sm font-bold text-ink">{label}</label>}
        {hint && <p className="mt-0.5 text-xs text-ink/45">{hint}</p>}
      </div>
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors",
          checked ? "bg-brand-green-700" : "bg-ink/15"
        )}
      >
        <span
          className={cn(
            "inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-[22px]" : "translate-x-[2px]"
          )}
        />
      </button>
    </div>
  );
}