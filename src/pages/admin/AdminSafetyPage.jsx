import React from "react";
import { ShieldAlert, ScrollText, Ban, Flag } from "lucide-react";
import { AdminHeader, Card } from "./AdminUI";
import { usePageMeta } from "../../lib/seo";
import { policyDocs, policies } from "../../config/policies";

export default function AdminSafetyPage() {
  usePageMeta({ title: "Safety & Rules | UAE Deals Admin", noindex: true });
  return (
    <>
      <AdminHeader title="Safety & Rules" description="Community safety guidance and rules shown on policy pages." />
      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-ink sm:text-lg"><ShieldAlert className="h-4 w-4 text-brand-red-600 sm:h-5 sm:w-5" /> Safety guidance</h3>
          <div className="mt-3 space-y-3 sm:mt-4 sm:space-y-4">
            {policyDocs.safety.sections.map((s) => (<div key={s.heading} className="rounded-xl bg-cream/60 p-3 sm:rounded-2xl sm:p-4"><h4 className="text-xs font-bold text-ink sm:text-sm">{s.heading}</h4><p className="mt-1 text-[12px] leading-relaxed text-ink/60 sm:text-[13px]">{s.body}</p></div>))}
          </div>
        </Card>
        <div className="space-y-4 sm:space-y-6">
          <Card>
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-ink sm:text-lg"><Ban className="h-4 w-4 text-brand-red-600 sm:h-5 sm:w-5" /> Prohibited content</h3>
            <ul className="mt-3 grid gap-1.5 sm:grid-cols-2 sm:mt-4 sm:gap-2">
              {policies.terms.rules.map((r) => (<li key={r} className="flex items-start gap-1.5 rounded-lg bg-cream/60 px-2.5 py-2 text-[12px] text-ink/65 sm:rounded-xl sm:px-3 sm:text-[13px]"><Flag className="mt-0.5 h-3 w-3 shrink-0 text-brand-red-600 sm:h-3.5 sm:w-3.5" />{r}</li>))}
            </ul>
          </Card>
          <Card>
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-ink sm:text-lg"><ScrollText className="h-4 w-4 text-brand-green-700 sm:h-5 sm:w-5" /> Moderation</h3>
            <p className="mt-2 text-xs leading-relaxed text-ink/60 sm:text-sm">Ads are subject to community rules. Violations may result in removal. Wording is centralized in <code className="rounded bg-ink/5 px-1 py-0.5 font-mono text-[11px]">src/config/policies.js</code>.</p>
          </Card>
        </div>
      </div>
    </>
  );
}
