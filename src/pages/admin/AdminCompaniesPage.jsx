import React, { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { AdminHeader, Card, Table, Badge, FormActions, useConfirm } from "./AdminUI";
import { Field, Input, Select, Textarea } from "../../components/ui/Field";
import { data } from "../../lib/data";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";
import { cn } from "../../lib/utils";
import { emirates as emirateConfig } from "../../config/emirates";
import { COMPANY_STATUSES } from "../../lib/services";

const emptyCompany = { name: "", contactName: "", contactEmail: "", contactPhone: "", industry: "", emirates: [], status: "pending", notes: "" };

export default function AdminCompaniesPage() {
  usePageMeta({ title: "Companies | UAE Deals Admin", noindex: true });
  const toast = useToast();
  const { confirm, Dialog } = useConfirm();
  const [editor, setEditor] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const companies = data.getCompanies();

  const openCreate = () => { setEditingId(null); setEditor({ ...emptyCompany }); };
  const openEdit = (c) => { setEditingId(c.id); setEditor({ ...c }); };
  const closeEditor = () => { setEditor(null); setEditingId(null); };

  const save = (e) => {
    e.preventDefault();
    if (!editor.name.trim()) { toast.error("Company name is required."); return; }
    toast.success(editingId ? "Company updated." : "Company added (pending).");
    closeEditor();
  };

  const setStatus = (c, status) => toast.success(`Status set to ${status}.`);

  const remove = async (c) => {
    const ok = await confirm({ title: `Delete "${c.name}"?`, message: "This removes the company and its advertising access.", confirmLabel: "Delete" });
    if (ok) toast.success("Company deleted.");
  };

  return (
    <>
      <AdminHeader title="Companies — Employer Access" description="Approved companies may post ads in assigned communities." actions={<button onClick={openCreate} className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-uae-green-gradient px-3.5 py-2 text-xs font-bold text-white shadow-glowGreen hover:shadow-lift sm:rounded-full sm:px-4 sm:text-sm"><Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> New Company</button>} />

      <div className="mb-4 grid grid-cols-2 gap-3 sm:mb-5 sm:gap-4 lg:grid-cols-4">
        {COMPANY_STATUSES.map((s) => (
          <Card key={s} className="p-3 sm:p-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-ink/45 sm:text-xs">{s}</p>
            <p className="mt-1 text-lg font-extrabold text-ink sm:text-2xl">{companies.filter((c) => c.status === s).length}</p>
          </Card>
        ))}
      </div>

      <Table head={["Company", "Contact", "Emirates", "Status", "Actions"]} empty="No companies yet.">
        {companies.map((c) => (
          <tr key={c.id} className="align-top hover:bg-cream/40">
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><p className="font-semibold text-ink">{c.name}</p>{c.industry && <p className="text-[11px] text-ink/45 sm:text-xs">{c.industry}</p>}</td>
            <td className="px-3 py-2.5 text-[11px] text-ink/60 sm:px-4 sm:py-3 sm:text-xs">
              {c.contactName && <p>{c.contactName}</p>}
              {c.contactEmail && <p>{c.contactEmail}</p>}
              {c.contactPhone && <p>{c.contactPhone}</p>}
            </td>
            <td className="px-3 py-2.5 text-[11px] text-ink/60 sm:px-4 sm:py-3 sm:text-xs">
              {(c.emirates || []).length ? (c.emirates || []).map((id) => emirateConfig.find((e) => e.id === id)?.name || id).join(", ") : "—"}
            </td>
            <td className="whitespace-nowrap px-3 py-2.5 sm:px-4 sm:py-3">
              <Select value={c.status} onChange={(e) => setStatus(c, e.target.value)} className="!py-1.5 text-xs" aria-label={`Status for ${c.name}`}>
                {COMPANY_STATUSES.map((s) => (<option key={s} value={s}>{s}</option>))}
              </Select>
            </td>
            <td className="whitespace-nowrap px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-0.5">
                <button onClick={() => openEdit(c)} className="cursor-pointer rounded-full p-1.5 text-ink/45 hover:bg-ink/5 hover:text-ink"><Pencil className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                <button onClick={() => remove(c)} className="cursor-pointer rounded-full p-1.5 text-brand-red-600/60 hover:bg-brand-red-50 hover:text-brand-red-600"><Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      {editor && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-3 pt-8 sm:p-4 sm:pt-12">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={closeEditor} />
          <div className="relative w-full max-w-lg rounded-2xl border border-ink/8 bg-white p-4 shadow-lift sm:max-w-2xl sm:rounded-[32px] sm:p-6 sm:py-8">
            <div className="mb-4 flex items-center justify-between sm:mb-6">
              <h2 className="text-base font-extrabold text-ink sm:text-xl">{editingId ? "Edit Company" : "New Company"}</h2>
              <button onClick={closeEditor} className="cursor-pointer rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={save} className="space-y-4 sm:space-y-5">
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Company name *"><Input value={editor.name} onChange={(e) => setEditor({ ...editor, name: e.target.value })} placeholder="e.g. GulfTech Solutions" /></Field>
                <Field label="Industry"><Input value={editor.industry} onChange={(e) => setEditor({ ...editor, industry: e.target.value })} placeholder="Technology" /></Field>
                <Field label="Contact name"><Input value={editor.contactName} onChange={(e) => setEditor({ ...editor, contactName: e.target.value })} /></Field>
                <Field label="Contact phone"><Input value={editor.contactPhone} onChange={(e) => setEditor({ ...editor, contactPhone: e.target.value })} /></Field>
                <Field label="Contact email" className="sm:col-span-2"><Input value={editor.contactEmail} onChange={(e) => setEditor({ ...editor, contactEmail: e.target.value })} /></Field>
              </div>
              <div className="rounded-xl border border-ink/8 bg-cream/50 p-3 sm:rounded-2xl sm:p-4">
                <p className="text-xs font-bold text-ink sm:text-sm">Notes</p>
                <Textarea value={editor.notes} onChange={(e) => setEditor({ ...editor, notes: e.target.value })} placeholder="Internal notes — not shown publicly." />
              </div>
              <Field label="Status"><Select value={editor.status} onChange={(e) => setEditor({ ...editor, status: e.target.value })}>{COMPANY_STATUSES.map((s) => (<option key={s} value={s}>{s}</option>))}</Select></Field>
              <FormActions onCancel={closeEditor} submitLabel={editingId ? "Save Company" : "Add Company"} />
            </form>
          </div>
        </div>
      )}
      {Dialog}
    </>
  );
}
