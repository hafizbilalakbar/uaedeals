import React, { useState } from "react";
import { Inbox, Trash2, Eye, X, Send } from "lucide-react";
import { AdminHeader, Card, Table, Badge, useConfirm } from "./AdminUI";
import { Field, Select, Textarea } from "../../components/ui/Field";
import { SUBMISSION_STATUSES, SubmissionService } from "../../lib/services";
import { useStore } from "../../lib/store";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";
import { cn, formatDate } from "../../lib/utils";

const STATUS_TONE = { Draft: "gray", Submitted: "amber", "Under Review": "blue", Approved: "green", Rejected: "red", Published: "green", Completed: "gray" };

export default function AdminSubmissionsPage() {
  usePageMeta({ title: "Ad Submissions | UAE Deals Admin", noindex: true });
  useStore();
  const toast = useToast();
  const { confirm, Dialog } = useConfirm();
  const [filter, setFilter] = useState("All");
  const [verticalFilter, setVerticalFilter] = useState("All");
  const [viewing, setViewing] = useState(null);
  const [statusDraft, setStatusDraft] = useState({});
  const [rejectDraft, setRejectDraft] = useState({});
  const submissions = SubmissionService.list();
  const statuses = ["All", ...SUBMISSION_STATUSES];
  const verticals = [{ id: "All", label: "All" }, { id: "general", label: "Product" }, { id: "real-estate", label: "RE" }];
  const filtered = submissions.filter((s) => {
    if (filter !== "All" && s.status !== filter) return false;
    if (verticalFilter !== "All") { const sv = s.listingType ? "real-estate" : "general"; if (sv !== verticalFilter) return false; }
    return true;
  });

  const setStatus = (sub, status) => { SubmissionService.update(sub.id, { status, note: status === "Rejected" ? (rejectDraft[sub.id] || "") : "" }); toast.success(`${sub.refId} → ${status}`); };
  const remove = async (sub) => {
    const ok = await confirm({ title: `Delete ${sub.refId}?`, message: "Permanently removes this submission.", confirmLabel: "Delete" });
    if (ok) { SubmissionService.remove(sub.id); if (viewing?.id === sub.id) setViewing(null); toast.success("Deleted."); }
  };
  const updateViewingStatus = (status) => { if (!viewing) return; SubmissionService.update(viewing.id, { status }); setViewing((v) => ({ ...v, status })); toast.success(`Marked as ${status}.`); };

  return (
    <>
      <AdminHeader title="Ad Submissions" description="Review and manage submitted ads." />

      <div className="mb-3 flex flex-wrap gap-1 sm:mb-5 sm:gap-2">
        {statuses.map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={cn("cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:rounded-full sm:px-4 sm:py-2 sm:text-sm", filter === s ? "bg-uae-green-gradient text-white shadow-glowGreen" : "border border-ink/10 bg-white text-ink/70 hover:border-brand-green-700/35")}>
            {s} ({s === "All" ? submissions.length : submissions.filter((x) => x.status === s).length})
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

      <Table head={["Ref", "Title", "Type", "Category", "Delivery", "Status", "Actions"]} empty="No submissions in this filter.">
        {filtered.map((sub) => (
          <tr key={sub.id} className="hover:bg-cream/40">
            <td className="px-3 py-2.5 font-mono text-[11px] font-bold text-brand-green-800 sm:px-4 sm:py-3 sm:text-[13px]">{sub.refId}</td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><p className="font-semibold text-ink">{sub.formData?.title || "Untitled"}</p><p className="text-[11px] text-ink/45 sm:text-xs">{formatDate(sub.createdAt)}</p></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><Badge tone={sub.listingType ? "red" : "green"}>{sub.listingType ? "RE" : "Product"}</Badge></td>
            <td className="px-3 py-2.5 text-[11px] text-ink/65 sm:px-4 sm:py-3 sm:text-xs">{sub.category}</td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><Badge tone={sub.deliveryMethod === "whatsapp" ? "green" : "blue"}>{sub.deliveryMethod}</Badge></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3">
              <Select value={statusDraft[sub.id] || sub.status} onChange={(e) => { const v = e.target.value; setStatusDraft((d) => ({ ...d, [sub.id]: v })); if (v === "Rejected") { const reason = window.prompt("Rejection reason:") || ""; setRejectDraft((d) => ({ ...d, [sub.id]: reason })); } setStatus(sub, v); }} className="w-auto !px-2 !py-1 !text-[11px] sm:!px-3 sm:!py-1.5 sm:!text-xs">
                {SUBMISSION_STATUSES.map((s) => (<option key={s} value={s}>{s}</option>))}
              </Select>
            </td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-0.5">
                <button onClick={() => setViewing(sub)} className="cursor-pointer rounded-full p-1.5 text-ink/45 hover:bg-ink/5 hover:text-ink"><Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                <button onClick={() => remove(sub)} className="cursor-pointer rounded-full p-1.5 text-brand-red-600/60 hover:bg-brand-red-50 hover:text-brand-red-600"><Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      {viewing && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setViewing(null)} />
          <div className="relative h-full w-full max-w-md overflow-y-auto border-l border-ink/8 bg-white p-4 shadow-lift sm:max-w-lg sm:p-6 sm:p-8">
            <div className="mb-4 flex items-start justify-between sm:mb-6">
              <div><p className="font-mono text-xs font-bold text-brand-green-800 sm:text-sm">{viewing.refId}</p><h2 className="mt-1 text-base font-extrabold text-ink sm:text-xl">{viewing.formData?.title || "Untitled"}</h2><p className="mt-1 text-[11px] text-ink/45 sm:text-xs">{formatDate(viewing.createdAt)} · {viewing.category}</p></div>
              <button onClick={() => setViewing(null)} className="cursor-pointer rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                <Badge tone={STATUS_TONE[viewing.status]}>{viewing.status}</Badge>
                <Badge tone={viewing.deliveryMethod === "whatsapp" ? "green" : "blue"}><Send className="mr-1 h-3 w-3" /> {viewing.deliveryMethod}</Badge>
                <Badge>Package: {viewing.packageId}</Badge>
              </div>
              <div className="rounded-xl border border-ink/8 bg-cream/40 p-3 sm:rounded-2xl sm:p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink/40 sm:text-[11px]">Ad details</p>
                <dl className="mt-2 space-y-1">
                  {Object.entries(viewing.formData || {}).map(([k, v]) => v && k !== "category" && k !== "listingType" ? (<div key={k} className="flex justify-between gap-3 text-xs"><dt className="text-ink/50 capitalize">{k.replace(/([A-Z])/g, " $1")}</dt><dd className="text-right font-medium text-ink">{String(v)}</dd></div>) : null)}
                </dl>
              </div>
              {viewing.images?.length > 0 && (<div><p className="text-[10px] font-bold uppercase tracking-wider text-ink/40 sm:text-[11px]">Photos ({viewing.images.length})</p><div className="mt-2 grid grid-cols-4 gap-1.5 sm:gap-2">{viewing.images.map((src, i) => (<img key={i} src={src} alt="" className="aspect-square w-full rounded-lg object-cover sm:rounded-xl" />))}</div></div>)}
              <div className="rounded-xl border border-ink/8 p-3 sm:rounded-2xl sm:p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink/40 sm:text-[11px]">Change status</p>
                <div className="mt-2 grid grid-cols-2 gap-1.5 sm:mt-3 sm:gap-2">
                  {["Under Review", "Approved", "Rejected", "Published"].map((s) => (<button key={s} onClick={() => updateViewingStatus(s)} className={cn("cursor-pointer rounded-lg border px-2.5 py-2 text-[11px] font-bold transition-colors sm:rounded-xl sm:px-3 sm:text-xs", viewing.status === s ? "border-brand-green-700/40 bg-brand-green-50 text-brand-green-800" : "border-ink/10 text-ink/65 hover:border-brand-green-700/30")}>{s}</button>))}
                </div>
                {viewing.status === "Rejected" && viewing.rejectionReason && <p className="mt-2 rounded-lg bg-brand-red-50 px-2.5 py-2 text-[11px] text-brand-red-700 sm:mt-3 sm:rounded-xl sm:text-xs">Reason: {viewing.rejectionReason}</p>}
                <div className="mt-2 sm:mt-3"><Field label="Admin note (private)"><Textarea value={viewing.adminNote || ""} onChange={(e) => { SubmissionService.update(viewing.id, { adminNote: e.target.value }); setViewing((v) => ({ ...v, adminNote: e.target.value })); }} placeholder="Internal note" /></Field></div>
              </div>
            </div>
          </div>
        </div>
      )}
      {Dialog}
    </>
  );
}
