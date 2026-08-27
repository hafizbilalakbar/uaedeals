import React, { useMemo, useState } from "react";
import {
  Search,
  LifeBuoy,
  Inbox,
  X,
  Trash2,
  MessageSquarePlus,
  Paperclip,
  Mail,
  Phone,
  FileText,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { AdminHeader, Card, Badge, useConfirm } from "./AdminUI";
import { Input, Textarea, Select } from "../../components/ui/Field";
import {
  SupportService,
  SUPPORT_CATEGORIES,
  SUPPORT_TICKET_STATUSES,
} from "../../lib/services";
import { useStore } from "../../lib/store";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";
import { formatDate, cn } from "../../lib/utils";

const CATEGORY_META = {
  "report-problem": { label: "Report a Problem", tone: "red" },
  "account-help": { label: "Account / Community Help", tone: "blue" },
  "report-ad": { label: "Report an Advertisement", tone: "amber" },
  "business-advertising": { label: "Business / Advertising", tone: "green" },
  general: { label: "General Support", tone: "gray" },
};

const STATUS_TONE = {
  New: "blue",
  "In Review": "amber",
  "In Progress": "amber",
  Resolved: "green",
  Closed: "gray",
};

const SORT_OPTIONS = [
  { id: "newest", label: "Newest first" },
  { id: "oldest", label: "Oldest first" },
  { id: "status", label: "By status" },
];

export default function AdminSupportPage() {
  usePageMeta({ title: "Support Tickets | UAE Deals Admin", noindex: true });
  const storeState = useStore();
  const toast = useToast();
  const { confirm, Dialog } = useConfirm();

  const tickets = storeState.supportTickets || [];

  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sort, setSort] = useState("newest");
  const [selected, setSelected] = useState(null);
  const [reply, setReply] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = tickets.filter((t) => {
      if (catFilter !== "all" && t.category !== catFilter) return false;
      if (statusFilter !== "all" && t.status !== statusFilter) return false;
      if (q) {
        const hay = [t.refId, t.name, t.email, t.subject, t.description, t.whatsapp]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (sort === "newest") list = [...list].sort((a, b) => b.createdAt - a.createdAt);
    else if (sort === "oldest") list = [...list].sort((a, b) => a.createdAt - b.createdAt);
    else list = [...list].sort((a, b) => (a.status < b.status ? -1 : a.status > b.status ? 1 : b.createdAt - a.createdAt));
    return list;
  }, [tickets, search, catFilter, statusFilter, sort]);

  const selectedTicket = useMemo(
    () => (selected ? tickets.find((t) => t.id === selected) || null : null),
    [tickets, selected]
  );

  const setStatus = (id, status) => {
    SupportService.update(id, { status, note: `Status updated to ${status}` });
    toast.success(`Status set to ${status}.`);
  };

  const submitReply = (id, e) => {
    e?.preventDefault?.();
    if (!reply.trim()) return;
    SupportService.respond(id, { text: reply.trim(), author: "Admin" });
    setReply("");
    toast.success("Response added to the ticket.");
  };

  const removeTicket = async (t) => {
    const ok = await confirm({ title: "Delete support request?", message: `This permanently removes ${t.refId}.`, confirmLabel: "Delete" });
    if (!ok) return;
    SupportService.remove(t.id);
    toast.success("Deleted.");
    if (selected === t.id) setSelected(null);
  };

  const close = () => {
    setSelected(null);
    setReply("");
  };

  return (
    <>
      <AdminHeader
        title="Support Tickets"
        description="Requests submitted through the public Help & Support Center. Open a ticket to review details, update its status and respond."
        actions={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/5 px-3 py-1.5 text-[10px] font-bold text-ink/60 sm:text-xs">
            <Inbox className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" /> {tickets.length} tickets
          </span>
        }
      />

      {/* Filters + search */}
      <div className="mb-4 flex flex-col gap-2.5 sm:mb-5">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" aria-hidden="true" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by reference, name, email, subject…"
              className="!py-2 pl-9 !text-sm"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="!w-auto !py-2 !text-sm min-w-[170px]">
              <option value="all">All categories</option>
              {SUPPORT_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </Select>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="!w-auto !py-2 !text-sm min-w-[150px]">
              <option value="all">All statuses</option>
              {SUPPORT_TICKET_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </Select>
            <Select value={sort} onChange={(e) => setSort(e.target.value)} className="!w-auto !py-2 !text-sm min-w-[140px]">
              {SORT_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>{o.label}</option>
              ))}
            </Select>
          </div>
        </div>

        {/* Status strip */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {["all", ...SUPPORT_TICKET_STATUSES].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={cn(
                "cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:rounded-full sm:px-3.5 sm:py-1.5 sm:text-[13px]",
                statusFilter === s ? "bg-ink text-white" : "border border-ink/10 bg-white text-ink/60 hover:border-ink/25"
              )}
            >
              {s === "all" ? "All" : s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card className="p-10 text-center">
          <Inbox className="mx-auto h-6 w-6 text-ink/25 sm:h-8 sm:w-8" aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold text-ink/60">
            {tickets.length === 0 ? "No support requests yet" : "No tickets match this view"}
          </p>
        </Card>
      ) : (
        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-ink/8 bg-cream/70">
                  {["Ref", "Category", "From", "Subject", "Received", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider text-ink/45 sm:px-4 sm:text-[11px]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/6">
                {filtered.map((t) => {
                  const meta = CATEGORY_META[t.category] || { label: t.category, tone: "gray" };
                  return (
                    <tr key={t.id} className="align-top hover:bg-cream/40">
                      <td className="whitespace-nowrap px-3 py-2.5 font-mono text-[10px] text-ink/50 sm:px-4 sm:text-[11px]">{t.refId}</td>
                      <td className="px-3 py-2.5 sm:px-4 sm:py-3">
                        <Badge tone={meta.tone}>{meta.label}</Badge>
                        {t.problemType ? <p className="mt-1 text-[11px] text-ink/55">{t.problemType}</p> : null}
                      </td>
                      <td className="px-3 py-2.5 sm:px-4 sm:py-3">
                        <p className="font-semibold text-ink">{t.name || "—"}</p>
                        <p className="text-[11px] text-ink/50">{t.email || "—"}</p>
                      </td>
                      <td className="px-3 py-2.5 sm:px-4 sm:py-3">
                        <p className="font-semibold text-ink">{t.subject || "—"}</p>
                        <p className="mt-0.5 max-w-[220px] truncate text-[11px] text-ink/50">{t.description}</p>
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-[11px] text-ink/50 sm:px-4 sm:py-3 sm:text-xs">{formatDate(t.createdAt)}</td>
                      <td className="whitespace-nowrap px-3 py-2.5 sm:px-4 sm:py-3">
                        <Badge tone={STATUS_TONE[t.status] || "gray"}>{t.status}</Badge>
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 sm:px-4 sm:py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setSelected(t.id)}
                            className="cursor-pointer rounded-full bg-brand-green-700/10 p-1.5 text-brand-green-800 hover:bg-brand-green-700/20"
                            title="Open ticket"
                          >
                            <FileText className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                          </button>
                          <button
                            onClick={() => removeTicket(t)}
                            className="cursor-pointer rounded-full p-1.5 text-ink/30 hover:bg-brand-red-50 hover:text-brand-red-600"
                            title="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* ── Ticket detail drawer ─────────────────────────────── */}
      <AnimatePresence>
        {selectedTicket && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={close} aria-hidden="true" />
            <motion.div
              className="relative flex max-h-[92vh] w-full max-w-3xl flex-col rounded-t-3xl border border-ink/8 bg-white shadow-lift sm:rounded-3xl"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.21, 0.6, 0.35, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Support ticket details"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3 border-b border-ink/8 p-4 sm:p-5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-base font-extrabold tracking-tight text-ink sm:text-lg">
                      {selectedTicket.subject || "Support Request"}
                    </h2>
                    <Badge tone={STATUS_TONE[selectedTicket.status] || "gray"}>{selectedTicket.status}</Badge>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-ink/45">
                    {selectedTicket.refId} · submitted {formatDateTime(selectedTicket.createdAt)}
                  </p>
                </div>
                <button
                  onClick={close}
                  aria-label="Close"
                  className="cursor-pointer rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-5">
                {/* Requester info */}
                <div className="grid gap-3 sm:grid-cols-3">
                  <InfoChip icon={Mail} label="Email" value={selectedTicket.email || "—"} />
                  <InfoChip icon={Phone} label="WhatsApp" value={selectedTicket.whatsapp || "—"} />
                  <InfoChip icon={LifeBuoy} label="Category" value={CATEGORY_META[selectedTicket.category]?.label || selectedTicket.category} />
                </div>

                {/* Details grid */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <DetailRow label="Submitted by" value={selectedTicket.name || "—"} />
                  <DetailRow label="Problem type" value={selectedTicket.problemType || "—"} />
                  <DetailRow label="Related emirate" value={selectedTicket.emirate || "—"} />
                  <DetailRow label="Related category" value={selectedTicket.relatedCategory || (selectedTicket.businessName ? `Business: ${selectedTicket.businessName}` : "—")} />
                </div>

                {/* Description */}
                <div className="mt-4 rounded-2xl border border-ink/8 bg-cream/40 p-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-ink/45">Description</h3>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink">{selectedTicket.description}</p>
                </div>

                {/* Attachment */}
                {selectedTicket.attachments?.length > 0 && (
                  <div className="mt-4">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-ink/45">Attachment</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {selectedTicket.attachments.map((a, i) => (
                        <a
                          key={i}
                          href={a.dataUrl}
                          download={a.name || "attachment"}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex max-w-full items-center gap-2 rounded-xl border border-ink/10 bg-white px-3 py-2 text-xs font-bold text-ink shadow-soft transition-colors hover:border-brand-green-700/30"
                        >
                          <Paperclip className="h-3.5 w-3.5 shrink-0 text-brand-green-700" aria-hidden="true" />
                          <span className="truncate">{a.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Status control */}
                <div className="mt-5 rounded-2xl border border-ink/8 bg-white p-4">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-ink/45">Set status</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {SUPPORT_TICKET_STATUSES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStatus(selectedTicket.id, s)}
                        className={cn(
                          "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors",
                          selectedTicket.status === s
                            ? "border-brand-green-700 bg-brand-green-700 text-white"
                            : "border-ink/10 bg-white text-ink/60 hover:border-brand-green-700/30 hover:text-ink"
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Admin response / conversation */}
                <div className="mt-5">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-ink/45">Conversation</h3>
                  <div className="mt-2 space-y-3">
                    <div className="rounded-2xl border border-brand-green-700/20 bg-brand-green-50/50 p-3">
                      <p className="text-[11px] font-bold text-brand-green-800">User · {formatDateTime(selectedTicket.createdAt)}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink">{selectedTicket.description}</p>
                    </div>
                    {(selectedTicket.adminResponses || []).map((r) => (
                      <div key={r.id} className="rounded-2xl border border-ink/8 bg-white p-3">
                        <p className="text-[11px] font-bold text-ink/60">{r.author} · {formatDateTime(r.at)}</p>
                        <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-ink">{r.text}</p>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => submitReply(selectedTicket.id, e)}
                    className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end"
                  >
                    <div className="flex-1">
                      <Textarea
                        value={reply}
                        onChange={(e) => setReply(e.target.value)}
                        placeholder="Write a response to the requester…"
                        className="!min-h-[70px]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={!reply.trim()}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-uae-green-gradient px-5 py-2.5 text-sm font-bold text-white shadow-glowGreen transition-shadow hover:shadow-lift disabled:opacity-50"
                    >
                      <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                      Send reply
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {Dialog}
    </>
  );
}

function InfoChip({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2.5 rounded-2xl border border-ink/8 bg-white p-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-green-50 text-brand-green-700">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-ink/45">{label}</p>
        <p className="truncate text-sm font-semibold text-ink">{value}</p>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="rounded-2xl border border-ink/8 bg-white p-3">
      <p className="text-[10px] font-bold uppercase tracking-wider text-ink/45">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-ink">{value}</p>
    </div>
  );
}

function formatDateTime(ts) {
  if (!ts) return "—";
  try {
    const d = new Date(ts);
    return `${d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · ${d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`;
  } catch {
    return "—";
  }
}
