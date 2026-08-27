import React, { useState } from "react";
import { Database, RotateCcw, Info, KeyRound } from "lucide-react";
import { AdminHeader, Card, useConfirm } from "./AdminUI";
import { Input } from "../../components/ui/Field";
import { AuthService, simpleHash } from "../../lib/services";
import { store } from "../../lib/store";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";
import { useStore } from "../../lib/store";

export default function AdminSettingsPage() {
  usePageMeta({ title: "Settings | UAE Deals Admin", noindex: true });
  const toast = useToast();
  const state = useStore();
  const { confirm, Dialog } = useConfirm();
  const [newCode, setNewCode] = useState("");
  const hasCode = Boolean(state.settings.adminAccessCodeHash);

  const setCode = () => { if (newCode.trim().length < 8) { toast.error("Use at least 8 characters."); return; } AuthService.setAccessCodeHash(simpleHash(newCode.trim())); setNewCode(""); toast.success("Access code updated."); };
  const resetAll = async () => {
    const ok = await confirm({ title: "Reset all local data?", message: "This wipes all stored data in this browser.", confirmLabel: "Reset Everything", tone: "red" });
    if (ok) { store.reset(); toast.success("Local data reset."); }
  };
  const usage = (() => { let t = 0; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); t += (k?.length || 0) + (localStorage.getItem(k)?.length || 0); } } catch {} return t; })();

  return (
    <>
      <AdminHeader title="Settings" description="Admin access code, local data and backend readiness." />
      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-ink sm:text-lg"><KeyRound className="h-4 w-4 text-brand-green-700 sm:h-5 sm:w-5" /> Admin access code</h3>
          <p className="mt-2 text-xs text-ink/55 sm:text-sm">{hasCode ? "An access code is set (hash, this browser only)." : "No access code set yet."}</p>
          <div className="mt-3 flex gap-2 sm:mt-4 sm:gap-3">
            <Input type="password" value={newCode} onChange={(e) => setNewCode(e.target.value)} placeholder="New code (min 8 chars)" className="flex-1" />
            <button onClick={setCode} className="shrink-0 cursor-pointer rounded-xl bg-uae-green-gradient px-4 py-2 text-xs font-bold text-white shadow-glowGreen hover:shadow-lift sm:rounded-full sm:px-5 sm:py-2.5 sm:text-sm">Update</button>
          </div>
          <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-ink/45 sm:mt-3 sm:text-xs"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-red-600" />Development-only gate. Production must use real backend auth.</p>
        </Card>
        <Card>
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-ink sm:text-lg"><Database className="h-4 w-4 text-brand-red-600 sm:h-5 sm:w-5" /> Local data</h3>
          <p className="mt-2 text-xs leading-relaxed text-ink/55 sm:text-sm">Approximately {(usage / 1024).toFixed(1)} KB used. Not shared with other visitors.</p>
          <div className="mt-3 space-y-1 text-[12px] text-ink/60 sm:mt-4 sm:text-[13px]">
            <p>· Groups overrides: {Object.keys(state.groups.updated).length + state.groups.added.length}</p>
            <p>· Submissions: {state.submissions.length}</p>
            <p>· Events: {state.events.length}</p>
          </div>
          <button onClick={resetAll} className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-brand-red-600/25 bg-brand-red-50 px-4 py-2 text-xs font-bold text-brand-red-700 hover:bg-brand-red-100 sm:mt-5 sm:rounded-full sm:px-5 sm:py-2.5 sm:text-sm"><RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Reset all</button>
        </Card>
      </div>
      <Card className="mt-4 sm:mt-6">
        <h3 className="text-sm font-extrabold text-ink sm:text-lg">Backend readiness</h3>
        <p className="mt-2 text-xs leading-relaxed text-ink/60 sm:text-sm">The data layer is isolated behind interfaces. A future backend can replace localStorage without UI rewrites.</p>
        <ol className="mt-2 list-decimal space-y-0.5 pl-4 text-xs text-ink/60 sm:mt-3 sm:space-y-1 sm:pl-5 sm:text-sm">
          <li>Add server-side authentication.</li>
          <li>Move secrets to environment variables.</li>
          <li>Send submissions to backend endpoints.</li>
          <li>Add real analytics (GA4 or Plausible).</li>
          <li>Legal review before production launch.</li>
        </ol>
      </Card>
      {Dialog}
    </>
  );
}
