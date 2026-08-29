import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Lock, ArrowLeft, Info } from "lucide-react";
import { AuthService, simpleHash } from "../../lib/services";
import { usePageMeta } from "../../lib/seo";
import { useToast } from "../../components/ui/Toast";
import { store } from "../../lib/store";

export default function AdminLoginPage() {
  usePageMeta({ title: "Admin Login | UAE Deals", noindex: true });
  const toast = useToast();
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const hasAccessCode = Boolean(store.getState().settings.adminAccessCodeHash);

  const submit = (e) => {
    e.preventDefault();
    setBusy(true);
    setTimeout(() => {
      const ok = AuthService.login(code.trim());
      setBusy(false);
      if (ok) { toast.success("Signed in."); window.location.href = "/admin/dashboard"; }
      else toast.error("That access code is not recognized.");
    }, 400);
  };

  const setupHash = (newCode) => {
    if (newCode.length < 8) { toast.error("Use at least 8 characters."); return; }
    AuthService.setAccessCodeHash(simpleHash(newCode));
    toast.success("Access code saved. Sign in with it now.");
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-sm sm:max-w-md">
        <Link to="/" className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink/50 transition-colors hover:text-brand-green-800 sm:mb-6 sm:text-sm"><ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Back to site</Link>
        <div className="rounded-2xl border border-ink/8 bg-white p-5 shadow-lift sm:rounded-[32px] sm:p-8">
          <div className="flex items-center justify-between">
              <img
                src="/brand/logo/uae-deals-header-logo.svg?v=2"
                alt="UAE Deals"
                width={2048}
                height={682}
                className="h-8 w-auto max-w-full sm:h-10"
                loading="eager"
              />
            <span className="inline-flex items-center gap-1 rounded-full bg-ink/5 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-ink/50 sm:px-2.5 sm:text-[10px]"><Lock className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> Admin</span>
          </div>
          <h1 className="mt-5 text-lg font-extrabold tracking-tight text-ink sm:mt-6 sm:text-2xl">Admin Access</h1>
          <p className="mt-1 text-xs text-ink/55 sm:text-sm">Development-only gate. No password is sent or stored.</p>

          {hasAccessCode ? (
            <form onSubmit={submit} className="mt-5 sm:mt-6">
              <label htmlFor="code" className="mb-1 block text-xs font-bold text-ink sm:mb-1.5 sm:text-[13px]">Access code</label>
              <input id="code" type="password" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter access code" autoComplete="off" className="w-full rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-sm font-medium text-ink shadow-soft outline-none transition-all placeholder:text-ink/35 focus:border-brand-green-700/40 focus:ring-4 focus:ring-brand-green-700/10 sm:rounded-2xl sm:px-4 sm:py-3" />
              <button type="submit" disabled={busy || !code.trim()} className="mt-3 w-full cursor-pointer rounded-xl bg-uae-green-gradient px-5 py-2.5 text-sm font-bold text-white shadow-glowGreen transition-shadow hover:shadow-lift disabled:opacity-60 sm:mt-4 sm:rounded-full sm:px-6 sm:py-3">{busy ? "Verifying…" : "Sign In"}</button>
            </form>
          ) : (
            <div className="mt-5 sm:mt-6">
              <p className="text-xs text-ink/60 sm:text-sm">No access code set. Create one now — stored only as a hash.</p>
              <div className="mt-3 sm:mt-4">
                <label htmlFor="newcode" className="mb-1 block text-xs font-bold text-ink sm:mb-1.5 sm:text-[13px]">Create access code</label>
                <input id="newcode" type="password" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Min 8 characters" className="w-full rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-sm font-medium text-ink shadow-soft outline-none transition-all placeholder:text-ink/35 focus:border-brand-green-700/40 focus:ring-4 focus:ring-brand-green-700/10 sm:rounded-2xl sm:px-4 sm:py-3" />
                <button type="button" disabled={code.trim().length < 8} onClick={() => setupHash(code.trim())} className="mt-3 w-full cursor-pointer rounded-xl bg-uae-green-gradient px-5 py-2.5 text-sm font-bold text-white shadow-glowGreen transition-shadow hover:shadow-lift disabled:opacity-60 sm:mt-4 sm:rounded-full sm:px-6 sm:py-3">Save Access Code</button>
              </div>
            </div>
          )}

          <p className="mt-5 flex items-start gap-2 rounded-xl bg-cream/70 p-3 text-[11px] leading-relaxed text-ink/55 sm:mt-6 sm:rounded-2xl sm:p-4 sm:text-xs">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green-700 sm:h-4 sm:w-4" />This gate is a local demo. Production must use server-side auth.
          </p>
        </div>
      </div>
    </div>
  );
}
