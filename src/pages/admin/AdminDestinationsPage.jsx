import React, { useState } from "react";
import { Info, Lock, MessageCircle, Mail, Server } from "lucide-react";
import { AdminHeader, Card } from "./AdminUI";
import { Input } from "../../components/ui/Field";
import { DestinationService } from "../../lib/services";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";
import { useStore } from "../../lib/store";

export default function AdminDestinationsPage() {
  usePageMeta({ title: "Destinations | UAE Deals Admin", noindex: true });
  const toast = useToast();
  useStore();
  const [dest, setDest] = useState({ ...DestinationService.get() });

  const save = (e) => {
    e.preventDefault();
    DestinationService.save({ whatsapp: dest.whatsapp.trim(), email: dest.email.trim(), api: dest.api });
    toast.success("Destinations saved.");
  };

  return (
    <>
      <AdminHeader title="Submission Destinations" description="Where ad submissions and contact messages are delivered. Private — never rendered on public site." />

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <form onSubmit={save} className="space-y-4 sm:space-y-5">
            <div className="flex items-start gap-2.5 sm:gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/12 text-[#0B6B3B] sm:h-10 sm:w-10 sm:rounded-2xl"><MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" /></span>
              <div className="flex-1">
                <label className="mb-1 block text-xs font-bold text-ink sm:mb-1.5 sm:text-[13px]">Admin WhatsApp</label>
                <Input value={dest.whatsapp} onChange={(e) => setDest({ ...dest, whatsapp: e.target.value })} placeholder="+923096762902" hint="International format for wa.me handoff." />
              </div>
            </div>
            <div className="flex items-start gap-2.5 sm:gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-red-600/10 text-brand-red-600 sm:h-10 sm:w-10 sm:rounded-2xl"><Mail className="h-4 w-4 sm:h-5 sm:w-5" /></span>
              <div className="flex-1">
                <label className="mb-1 block text-xs font-bold text-ink sm:mb-1.5 sm:text-[13px]">Admin email</label>
                <Input type="email" value={dest.email} onChange={(e) => setDest({ ...dest, email: e.target.value })} placeholder="devexpohub@gmail.com" hint="Used for mailto handoff." />
              </div>
            </div>
            <div className="rounded-xl border border-ink/8 bg-cream/50 p-3 sm:rounded-2xl sm:p-4">
              <div className="flex items-start gap-2.5 sm:gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-ink/5 text-ink/60 sm:h-10 sm:w-10 sm:rounded-2xl"><Server className="h-4 w-4 sm:h-5 sm:w-5" /></span>
                <div className="flex-1">
                  <label className="mb-1 block text-xs font-bold text-ink sm:mb-1.5 sm:text-[13px]">Future backend endpoints</label>
                  <Input value={dest.api?.submissionEndpoint || ""} onChange={(e) => setDest({ ...dest, api: { ...dest.api, submissionEndpoint: e.target.value } })} placeholder="https://api.example.com/v1/submissions" hint="Optional." />
                  <div className="mt-2 sm:mt-3"><Input value={dest.api?.uploadEndpoint || ""} onChange={(e) => setDest({ ...dest, api: { ...dest.api, uploadEndpoint: e.target.value } })} placeholder="https://api.example.com/v1/uploads" hint="Optional upload endpoint." /></div>
                </div>
              </div>
            </div>
            <div className="flex justify-end"><button type="submit" className="cursor-pointer rounded-xl bg-uae-green-gradient px-4 py-2 text-xs font-bold text-white shadow-glowGreen transition-shadow hover:shadow-lift sm:rounded-full sm:px-6 sm:py-2.5 sm:text-sm">Save Destinations</button></div>
          </form>
        </Card>

        <div className="space-y-3 sm:space-y-4">
          <Card className="border-brand-red-600/20 bg-brand-red-50/40">
            <p className="flex items-start gap-2 text-xs leading-relaxed text-ink/70 sm:text-sm"><Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-red-600 sm:h-4 sm:w-4" /><span><strong className="text-brand-red-800">Private by design.</strong> Values only build user-initiated delivery links.</span></p>
            <p className="mt-2 flex items-start gap-2 text-[11px] leading-relaxed text-ink/55 sm:mt-3 sm:text-xs"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-red-600 sm:h-4 sm:w-4" />Static frontend — values exist in client-side JS.</p>
          </Card>
          <Card>
            <h3 className="text-sm font-bold text-ink">Delivery behavior</h3>
            <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-ink/60 sm:mt-3 sm:text-[13px]">
              <li>· Every submission delivered through exactly one channel.</li>
              <li>· Handoff only happens after user clicks — nothing is auto-sent.</li>
              <li>· A reference ID is generated for every submission.</li>
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
