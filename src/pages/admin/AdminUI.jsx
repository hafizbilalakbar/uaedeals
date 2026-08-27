import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, AlertTriangle } from "lucide-react";
import { cn } from "../../lib/utils";

export function AdminHeader({ title, description, actions }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-lg font-extrabold tracking-tight text-ink sm:text-xl lg:text-2xl">{title}</h1>
        {description && <p className="mt-1 text-xs leading-relaxed text-ink/55 sm:text-sm">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Card({ children, className = "" }) {
  return <div className={cn("rounded-2xl border border-ink/8 bg-white p-4 shadow-soft sm:p-5", className)}>{children}</div>;
}

export function Stat({ icon: Icon, label, value, tone = "green", hint }) {
  const tones = {
    green: "bg-brand-green-700/10 text-brand-green-800",
    red: "bg-brand-red-600/10 text-brand-red-700",
    ink: "bg-ink/5 text-ink/70",
  };
  return (
    <Card className="flex items-start gap-3 sm:gap-4">
      <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11 sm:rounded-2xl", tones[tone])}>
        <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-ink/45 sm:text-xs">{label}</p>
        <p className="mt-0.5 text-xl font-extrabold text-ink sm:text-2xl">{value}</p>
        {hint && <p className="mt-0.5 text-[11px] text-ink/45 sm:text-xs">{hint}</p>}
      </div>
    </Card>
  );
}

export function Badge({ children, tone = "gray", className }) {
  const tones = {
    gray: "bg-ink/5 text-ink/60",
    green: "bg-brand-green-700/10 text-brand-green-800",
    red: "bg-brand-red-600/10 text-brand-red-700",
    amber: "bg-amber-500/10 text-amber-700",
    blue: "bg-sky-500/10 text-sky-700",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold sm:px-2.5 sm:text-[11px]", tones[tone], className)}>
      {children}
    </span>
  );
}

export function Table({ head, children, empty }) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-xs sm:min-w-[640px] sm:text-sm">
          <thead>
            <tr className="border-b border-ink/8 bg-cream/70">
              {head.map((h, i) => (
                <th key={i} className="px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider text-ink/45 sm:px-4 sm:text-[11px]">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/6">{children}</tbody>
        </table>
      </div>
      {empty && <div className="p-8 text-center text-sm text-ink/50 sm:p-10">{empty}</div>}
    </Card>
  );
}

export function ConfirmDialog({ open, title, message, confirmLabel = "Confirm", tone = "red", onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-4">
          <motion.div
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
          />
          <motion.div
            className="relative w-full max-w-sm rounded-2xl border border-ink/8 bg-white p-5 shadow-lift sm:rounded-3xl sm:p-6"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            role="alertdialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close"
              className="absolute right-3 top-3 cursor-pointer rounded-full p-1 text-ink/40 hover:bg-ink/5 hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl sm:h-11 sm:w-11 sm:rounded-2xl", tone === "red" ? "bg-brand-red-600/10 text-brand-red-600" : "bg-brand-green-700/10 text-brand-green-800")}>
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-extrabold text-ink sm:mt-4 sm:text-lg">{title}</h3>
            {message && <p className="mt-1 text-xs leading-relaxed text-ink/60 sm:text-sm">{message}</p>}
            <div className="mt-5 flex gap-2.5 sm:mt-6">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 cursor-pointer rounded-xl border border-ink/10 px-4 py-2.5 text-sm font-bold text-ink hover:bg-ink/5 sm:rounded-full"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className={cn(
                  "flex-1 cursor-pointer rounded-xl px-4 py-2.5 text-sm font-bold text-white sm:rounded-full",
                  tone === "red" ? "bg-brand-red-600 hover:bg-brand-red-700" : "bg-uae-green-gradient"
                )}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function FormActions({ onCancel, submitLabel = "Save Changes", submitting = false }) {
  return (
    <div className="mt-5 flex flex-col-reverse gap-2.5 sm:mt-6 sm:flex-row sm:items-center sm:justify-end">
      {onCancel && (
        <button type="button" onClick={onCancel} className="cursor-pointer rounded-xl border border-ink/10 px-5 py-2.5 text-sm font-bold text-ink hover:bg-ink/5 sm:rounded-full">
          Cancel
        </button>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="cursor-pointer rounded-xl bg-uae-green-gradient px-5 py-2.5 text-sm font-bold text-white shadow-glowGreen transition-shadow hover:shadow-lift disabled:opacity-60 sm:rounded-full sm:px-6"
      >
        {submitLabel}
      </button>
    </div>
  );
}

export function useConfirm() {
  const [state, setState] = useState({ open: false, title: "", message: "", confirmLabel: "Confirm", tone: "red", onConfirm: null });

  const confirm = (opts) =>
    new Promise((resolve) => {
      setState({
        open: true,
        title: opts.title || "Are you sure?",
        message: opts.message || "",
        confirmLabel: opts.confirmLabel || "Confirm",
        tone: opts.tone || "red",
        onConfirm: () => {
          resolve(true);
          setState((s) => ({ ...s, open: false }));
        },
      });
    });

  const cancel = () => setState((s) => ({ ...s, open: false }));

  const Dialog = (
    <ConfirmDialog
      open={state.open}
      title={state.title}
      message={state.message}
      confirmLabel={state.confirmLabel}
      tone={state.tone}
      onConfirm={state.onConfirm}
      onCancel={cancel}
    />
  );

  return { confirm, Dialog };
}
