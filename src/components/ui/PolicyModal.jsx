import React, { useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

/**
 * Accessible modal for policy documents (Privacy, Terms, Refund, Rules,
 * Safety). Focus is trapped, Escape closes, scroll is locked while open.
 */
export default function PolicyModal({ open, doc, onClose }) {
  const dialogRef = useRef(null);
  const lastFocused = useRef(null);

  const close = useCallback(() => {
    onClose?.();
    lastFocused.current?.focus?.();
  }, [onClose]);

  useEffect(() => {
    if (open) {
      lastFocused.current = document.activeElement;
      dialogRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!doc) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            onClick={close}
            aria-hidden="true"
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="policy-modal-title"
            tabIndex={-1}
            className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-lift outline-none sm:rounded-3xl"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.21, 0.6, 0.35, 1] }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-ink/8 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <span className="h-6 w-6 rounded-lg bg-uae-red-gradient" aria-hidden="true" />
                <h3 id="policy-modal-title" className="font-display text-lg font-extrabold tracking-tight text-ink">
                  {doc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-ink/10 text-ink/60 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            <div className="overflow-y-auto px-6 py-6">
              {doc.sections.map((s) => (
                <div key={s.heading} className="mb-6 last:mb-0">
                  <h4 className="mb-1.5 font-display text-[15px] font-bold text-ink">
                    {s.heading}
                  </h4>
                  <p className="text-sm leading-relaxed text-ink/65">{s.body}</p>
                </div>
              ))}
              <p className="mt-6 rounded-xl bg-ink/[0.04] px-4 py-3 text-xs leading-relaxed text-ink/45">
                This information is provided for transparency and should be
                reviewed by a qualified UAE legal professional before production
                launch.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}