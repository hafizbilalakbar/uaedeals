import React, { useState } from "react";
import { Check, X, Eye, Trash2, ShieldCheck, Info } from "lucide-react";
import { AdminHeader, Card, Table, Badge, useConfirm } from "./AdminUI";
import { Textarea } from "../../components/ui/Field";
import { PaymentService, PURCHASE_STATUSES } from "../../lib/services";
import { useStore } from "../../lib/store";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";
import { cn, formatDate } from "../../lib/utils";

const STATUS_TONE = { Pending: "amber", Approved: "green", Rejected: "red" };
const METHOD_LABEL = { bank: "Bank Transfer", sadapay: "SadaPay", crypto: "Crypto" };

export default function AdminPaymentsPage() {
  usePageMeta({ title: "Payments | UAE Deals Admin", noindex: true });
  useStore();
  const toast = useToast();
  const { confirm, Dialog } = useConfirm();
  const [filter, setFilter] = useState("All");
  const [verticalFilter, setVerticalFilter] = useState("All");
  const [viewing, setViewing] = useState(null);
  const [note, setNote] = useState("");
  const purchases = PaymentService.list();
  const statuses = ["All", ...PURCHASE_STATUSES];
  const verticals = [{ id: "All", label: "All" }, { id: "general", label: "Product" }, { id: "real-estate", label: "RE" }];
  const filtered = purchases.filter((p) => (filter === "All" || p.status === filter) && (verticalFilter === "All" || p.vertical === verticalFilter));

  const decide = async (purchase, status) => {
    const ok = await confirm({ title: status === "Approved" ? `Approve ${purchase.refId}?` : `Reject ${purchase.refId}?`, message: status === "Approved" ? "This activates the package for the buyer." : "The buyer can resubmit.", confirmLabel: status === "Approved" ? "Approve" : "Reject", tone: status === "Approved" ? "green" : "red" });
    if (ok) { PaymentService.update(purchase.id, { status, note: note.trim() || (status === "Rejected" ? "Payment needs attention." : "Payment verified.") }); toast.success(status === "Approved" ? "Package activated." : "Rejected."); setNote(""); }
  };

  const remove = async (purchase) => {
    const ok = await confirm({ title: `Delete ${purchase.refId}?`, message: "Permanently removes the purchase record.", confirmLabel: "Delete" });
    if (ok) { PaymentService.remove(purchase.id); if (viewing?.id === purchase.id) setViewing(null); toast.success("Deleted."); }
  };

  return (
    <>
      <AdminHeader title="Payments" description="Manually verify package payments. Nothing is auto-approved." />

      <div className="mb-3 flex flex-wrap gap-1 sm:mb-5 sm:gap-2">
        {statuses.map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={cn("cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:rounded-full sm:px-4 sm:py-2 sm:text-sm", filter === s ? "bg-uae-green-gradient text-white shadow-glowGreen" : "border border-ink/10 bg-white text-ink/70 hover:border-brand-green-700/35")}>
            {s} ({s === "All" ? purchases.length : purchases.filter((x) => x.status === s).length})
          </button>
        ))}
      </div>
      <div className="mb-3 flex flex-wrap gap-1 sm:mb-5 sm:gap-2">
        {verticals.map((v) => (
          <button key={v.id} onClick={() => setVerticalFilter(v.id)} className={cn("cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:rounded-full sm:px-4 sm:py-2 sm:text-sm", verticalFilter === v.id ? "bg-ink text-white shadow-soft" : "border border-ink/10 bg-white text-ink/70 hover:border-ink/25")}>
            {v.label}
          </button>
        ))}
      </div>

      <div className="mb-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-[11px] leading-relaxed text-amber-800 sm:mb-5 sm:rounded-2xl sm:px-5 sm:py-4 sm:text-sm">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
        <span>There is no automatic payment integration. Approving marks the payment verified so the package becomes active. Never approve without reviewing the proof.</span>
      </div>

      <Table head={["Ref", "Package", "Payer", "Amount", "Method", "Date", "Status", "Actions"]} empty="No payments in this filter.">
        {filtered.map((p) => (
          <tr key={p.id} className="hover:bg-cream/40">
            <td className="px-3 py-2.5 font-mono text-[11px] font-bold text-brand-green-800 sm:px-4 sm:py-3 sm:text-[13px]">{p.refId}</td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><p className="font-semibold text-ink">{p.packageName}</p><p className="text-[11px] text-ink/45 sm:text-xs">{p.vertical === "real-estate" ? "RE" : "General"}</p></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><p className="text-xs font-semibold text-ink sm:text-sm">{p.payerName}</p><p className="text-[11px] text-ink/45 sm:text-xs">{p.payerPhone}</p></td>
            <td className="px-3 py-2.5 font-semibold text-ink sm:px-4 sm:py-3">{p.currency} {p.price}</td>
            <td className="px-3 py-2.5 text-[11px] text-ink/65 sm:px-4 sm:py-3 sm:text-xs">{METHOD_LABEL[p.method] || p.method}</td>
            <td className="px-3 py-2.5 text-[11px] text-ink/50 sm:px-4 sm:py-3 sm:text-xs">{formatDate(p.createdAt)}</td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><Badge tone={STATUS_TONE[p.status]}>{p.status}</Badge></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-0.5">
                <button onClick={() => setViewing(p)} className="cursor-pointer rounded-full p-1.5 text-ink/45 hover:bg-ink/5 hover:text-ink"><Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                <button onClick={() => decide(p, "Approved")} disabled={p.status === "Approved"} className="cursor-pointer rounded-full p-1.5 text-brand-green-700 hover:bg-brand-green-50 disabled:opacity-30"><Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                <button onClick={() => decide(p, "Rejected")} disabled={p.status === "Rejected"} className="cursor-pointer rounded-full p-1.5 text-brand-red-600 hover:bg-brand-red-50 disabled:opacity-30"><X className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                <button onClick={() => remove(p)} className="cursor-pointer rounded-full p-1.5 text-ink/45 hover:bg-brand-red-50 hover:text-brand-red-600"><Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      {viewing && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-3 pt-8 sm:p-4 sm:pt-12">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setViewing(null)} />
          <div className="relative w-full max-w-lg rounded-2xl border border-ink/8 bg-white p-4 shadow-lift sm:max-w-2xl sm:rounded-[32px] sm:p-6 sm:py-8">
            <div className="mb-4 flex items-center justify-between sm:mb-6">
              <div><h2 className="text-base font-extrabold text-ink sm:text-xl">Payment {viewing.refId}</h2><p className="text-[11px] text-ink/45 sm:text-xs">{formatDate(viewing.createdAt)} · {METHOD_LABEL[viewing.method]}</p></div>
              <button onClick={() => setViewing(null)} className="cursor-pointer rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              <Card className="!p-3 sm:!p-4"><p className="text-[10px] font-bold uppercase tracking-wider text-ink/40 sm:text-[11px]">Package</p><p className="mt-1 text-base font-extrabold text-ink sm:text-lg">{viewing.packageName}</p><p className="text-sm font-semibold text-brand-green-700">{viewing.currency} {viewing.price}</p></Card>
              <Card className="!p-3 sm:!p-4"><p className="text-[10px] font-bold uppercase tracking-wider text-ink/40 sm:text-[11px]">Payer</p><p className="mt-1 text-sm font-semibold text-ink">{viewing.payerName}</p><p className="text-xs text-ink/60">{viewing.payerPhone}</p></Card>
            </div>
            <div className="mt-4 sm:mt-5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ink/40 sm:text-[11px]">Payment proof</p>
              {viewing.proof?.length ? (<div className="mt-2 grid gap-2 sm:grid-cols-2 sm:gap-3">{viewing.proof.map((src, i) => (<img key={i} src={src} alt={`Proof ${i + 1}`} className="aspect-[4/3] w-full rounded-xl border border-ink/8 object-cover sm:rounded-2xl" />))}</div>) : (<p className="mt-2 rounded-lg bg-ink/[0.03] p-3 text-xs text-ink/50 sm:rounded-xl sm:p-4">No proof uploaded.</p>)}
            </div>
            {viewing.notes && <div className="mt-4 rounded-xl bg-cream/60 p-3 sm:mt-5 sm:rounded-2xl sm:p-4"><p className="text-[10px] font-bold uppercase tracking-wider text-ink/40 sm:text-[11px]">Buyer notes</p><p className="mt-1 text-xs text-ink/65 sm:text-sm">{viewing.notes}</p></div>}
            {viewing.timeline?.length > 0 && <div className="mt-4 sm:mt-5"><p className="text-[10px] font-bold uppercase tracking-wider text-ink/40 sm:text-[11px]">Timeline</p><ul className="mt-2 space-y-1">{viewing.timeline.map((t, i) => (<li key={i} className="text-[11px] text-ink/55 sm:text-xs"><span className="font-bold text-ink">{t.status}</span> — {t.note} <span className="text-ink/35">({formatDate(t.at)})</span></li>))}</ul></div>}
            <div className="mt-4 sm:mt-6"><Textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder={viewing.status === "Rejected" ? "Rejection reason…" : "Admin note…"} /></div>
            <div className="mt-3 flex flex-col-reverse items-stretch gap-2 sm:mt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-1.5 text-[11px] text-ink/45 sm:text-xs"><ShieldCheck className="h-3.5 w-3.5 text-brand-green-700" /> Status: <Badge tone={STATUS_TONE[viewing.status]}>{viewing.status}</Badge></p>
              <div className="flex gap-2">
                <button onClick={() => decide(viewing, "Approved")} disabled={viewing.status === "Approved"} className="flex-1 cursor-pointer rounded-xl bg-uae-green-gradient px-4 py-2 text-xs font-bold text-white shadow-glowGreen disabled:opacity-50 sm:flex-none sm:rounded-full sm:px-5 sm:py-2.5 sm:text-sm">Approve</button>
                <button onClick={() => decide(viewing, "Rejected")} disabled={viewing.status === "Rejected"} className="flex-1 cursor-pointer rounded-xl bg-brand-red-600 px-4 py-2 text-xs font-bold text-white disabled:opacity-50 sm:flex-none sm:rounded-full sm:px-5 sm:py-2.5 sm:text-sm">Reject</button>
              </div>
            </div>
          </div>
        </div>
      )}
      {Dialog}
    </>
  );
}
