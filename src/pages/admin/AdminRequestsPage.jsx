import React, { useMemo, useState } from "react";
import { Check, X, Trash2, Users, Store, Briefcase, MessageSquareText, Inbox } from "lucide-react";
import { AdminHeader, Card, Table, Badge, useConfirm } from "./AdminUI";
import { Input, Textarea } from "../../components/ui/Field";
import { data } from "../../lib/data";
import { RequestsService } from "../../lib/services";
import { upsertGroup } from "../../lib/store";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";
import { uid, formatDate, cn } from "../../lib/utils";
import { emirates as emirateConfig } from "../../config/emirates";

const TYPE_META = { community: { icon: Users, label: "Community", tone: "green" }, business: { icon: Store, label: "Business", tone: "amber" }, employer: { icon: Briefcase, label: "Employer", tone: "blue" } };

export default function AdminRequestsPage() {
  usePageMeta({ title: "Requests | UAE Deals Admin", noindex: true });
  const toast = useToast();
  const { confirm, Dialog } = useConfirm();
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [note, setNote] = useState({});
  const requests = data.getRequests();
  const filtered = useMemo(() => requests.filter((r) => (typeFilter === "all" || r.type === typeFilter) && (statusFilter === "all" || r.status === statusFilter)), [requests, typeFilter, statusFilter]);
  const stats = RequestsService.stats();
  const setNoteFor = (id, value) => setNote((n) => ({ ...n, [id]: value }));

  const approve = async (r) => {
    const ok = await confirm({ title: `Approve ${TYPE_META[r.type]?.label.toLowerCase()} request?`, message: "Approving creates a DRAFT (hidden until published).", confirmLabel: "Approve", tone: "green" });
    if (!ok) return;
    const form = r.form || {};
    if (r.type === "community") upsertGroup({ id: uid("grp"), name: form.name || "New community", category: form.category || "Other", subcategory: form.subcategory || "", emirate: form.emirate || "uae", communityType: "free", jobTier: "", description: form.description || "", image: form.image || "", whatsappUrl: form.whatsapp || "", featured: false, visible: false, status: "pending", memberCount: null, memberCountVerifiedAt: null, location: "UAE", tags: [], order: 0 });
    RequestsService.update(r.id, { status: "Approved", adminNote: note[r.id] || "" });
    toast.success("Approved.");
    setNoteFor(r.id, "");
  };

  const reject = async (r) => {
    const ok = await confirm({ title: `Reject?`, message: "The request stays with status Rejected.", confirmLabel: "Reject" });
    if (ok) { RequestsService.update(r.id, { status: "Rejected", adminNote: note[r.id] || "" }); toast.success("Rejected."); setNoteFor(r.id, ""); }
  };

  const remove = async (r) => {
    const ok = await confirm({ title: "Delete request?", message: "Permanently removes the request.", confirmLabel: "Delete" });
    if (ok) { RequestsService.remove(r.id); toast.success("Deleted."); }
  };

  return (
    <>
      <AdminHeader title="Requests Inbox" description="Community, business and employer requests. Nothing is ever auto-approved." actions={<span className="inline-flex items-center gap-1.5 rounded-full bg-ink/5 px-3 py-1.5 text-[10px] font-bold text-ink/60 sm:text-xs"><Inbox className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> {stats.total} requests</span>} />

      <div className="mb-4 flex flex-wrap gap-1.5 sm:mb-5 sm:gap-2">
        {["all", "community", "business", "employer"].map((t) => (
          <button key={t} type="button" onClick={() => setTypeFilter(t)} className={cn("cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:rounded-full sm:px-4 sm:py-2 sm:text-sm", typeFilter === t ? "bg-uae-green-gradient text-white shadow-glowGreen" : "border border-ink/10 bg-white text-ink/70 hover:border-brand-green-700/35")}>
            {t === "all" ? `All (${stats.total})` : `${TYPE_META[t].label} (${stats.byType[t] || 0})`}
          </button>
        ))}
        <div className="flex flex-wrap gap-1 sm:ml-auto sm:gap-2">
          {["all", "Pending", "Approved", "Rejected"].map((s) => (
            <button key={s} type="button" onClick={() => setStatusFilter(s)} className={cn("cursor-pointer rounded-lg px-2.5 py-1 text-[10px] font-semibold transition-colors sm:rounded-full sm:px-3.5 sm:py-1.5 sm:text-[13px]", statusFilter === s ? "bg-ink text-white" : "border border-ink/10 bg-white text-ink/60 hover:border-ink/25")}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card className="p-8 text-center sm:p-10">
          <Inbox className="mx-auto h-6 w-6 text-ink/25 sm:h-8 sm:w-8" />
          <p className="mt-2 text-xs font-semibold text-ink/60 sm:text-sm">No requests in this view</p>
        </Card>
      ) : (
        <Card className="p-0">
          <Table head={["Type", "Request", "From", "Received", "Status", "Note", "Actions"]} empty="">
            {filtered.map((r) => {
              const meta = TYPE_META[r.type] || { icon: MessageSquareText, label: r.type };
              const Icon = meta.icon;
              const form = r.form || {};
              const title = r.type === "employer" ? form.companyName : r.type === "business" ? form.name : form.name || "Community request";
              const detail = r.type === "employer" ? `${form.contactName}${form.contactEmail ? " · " + form.contactEmail : ""}` : r.type === "business" ? `${emirateConfig.find((e) => e.id === form.emirate)?.name || ""} · ${form.category || ""}` : form.description || "";
              return (
                <tr key={r.id} className="align-top hover:bg-cream/40">
                  <td className="whitespace-nowrap px-3 py-2.5 sm:px-4 sm:py-3"><Badge tone={meta.tone}><Icon className="mr-1 inline h-3 w-3" />{meta.label}</Badge></td>
                  <td className="px-3 py-2.5 sm:px-4 sm:py-3"><p className="font-semibold text-ink">{title}</p><p className="mt-0.5 max-w-[200px] text-[11px] leading-relaxed text-ink/50 sm:max-w-xs sm:text-xs">{detail}</p><p className="mt-1 font-mono text-[10px] text-ink/40 sm:text-[11px]">{r.refId}</p></td>
                  <td className="px-3 py-2.5 text-[11px] text-ink/55 sm:px-4 sm:py-3 sm:text-xs">{r.type === "employer" ? form.contactPhone : form.email || form.whatsapp || "—"}</td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-[11px] text-ink/50 sm:px-4 sm:py-3 sm:text-xs">{formatDate(r.createdAt)}</td>
                  <td className="whitespace-nowrap px-3 py-2.5 sm:px-4 sm:py-3"><Badge tone={r.status === "Approved" ? "green" : r.status === "Rejected" ? "red" : "amber"}>{r.status}</Badge></td>
                  <td className="px-3 py-2.5 sm:px-4 sm:py-3"><Input value={note[r.id] || ""} onChange={(e) => setNoteFor(r.id, e.target.value)} placeholder="Note" className="min-w-[80px] !py-1.5 !text-[11px] sm:min-w-[140px] sm:!py-2 sm:!text-xs" /></td>
                  <td className="whitespace-nowrap px-3 py-2.5 sm:px-4 sm:py-3">
                    {r.status === "Pending" && (
                      <div className="flex items-center gap-1">
                        <button onClick={() => approve(r)} className="cursor-pointer rounded-full bg-brand-green-700/10 p-1.5 text-brand-green-800 hover:bg-brand-green-700/20"><Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                        <button onClick={() => reject(r)} className="cursor-pointer rounded-full bg-brand-red-600/10 p-1.5 text-brand-red-700 hover:bg-brand-red-600/20"><X className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                      </div>
                    )}
                    <button onClick={() => remove(r)} className="ml-1 cursor-pointer rounded-full p-1.5 text-ink/30 hover:bg-brand-red-50 hover:text-brand-red-600"><Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                  </td>
                </tr>
              );
            })}
          </Table>
        </Card>
      )}
      <p className="mt-3 text-[11px] text-ink/45 sm:text-xs">Approval creates a DRAFT only — entries stay hidden until published.</p>
      {Dialog}
    </>
  );
}
