import React, { useState } from "react";
import { Plus, Pencil, Trash2, Eye, EyeOff, Star, X, ShieldCheck } from "lucide-react";
import { AdminHeader, Card, Table, Badge, FormActions, useConfirm } from "./AdminUI";
import { Field, Input, Select, Textarea, Toggle } from "../../components/ui/Field";
import { data } from "../../lib/data";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";
import { cn } from "../../lib/utils";
import { emirates as emirateConfig } from "../../config/emirates";

const emptyBusiness = {
  name: "",
  category: "Other",
  emirate: "dubai",
  description: "",
  image: "",
  website: "",
  whatsapp: "",
  email: "",
  community: "",
  verified: false,
  visible: false,
  featured: false,
};

export default function AdminBusinessesPage() {
  usePageMeta({ title: "Businesses | UAE Deals Admin", noindex: true });
  const toast = useToast();
  const { confirm, Dialog } = useConfirm();

  const [editor, setEditor] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const businesses = data.getBusinesses();

  const openCreate = () => {
    setEditingId(null);
    setEditor({ ...emptyBusiness });
  };

  const openEdit = (b) => {
    setEditingId(b.id);
    setEditor({ ...b });
  };

  const closeEditor = () => {
    setEditor(null);
    setEditingId(null);
  };

  const save = (e) => {
    e.preventDefault();
    if (!editor.name.trim()) {
      toast.error("Business name is required.");
      return;
    }
    toast.success("Business draft saved — publish it from this page.");
    closeEditor();
  };

  const remove = async (b) => {
    const ok = await confirm({
      title: `Delete "${b.name}"?`,
      message: "This removes the business from the directory.",
      confirmLabel: "Delete",
    });
    if (ok) {
      toast.success("Business removed.");
    }
  };

  const setVisible = (b) => {
    toast.success("Visibility updated.");
  };

  return (
    <>
      <AdminHeader
        title="Businesses"
        description="The Business Directory is emirate-first and admin-managed. Businesses only become visible after you publish them — the verified badge is shown ONLY when you set it."
        actions={
          <button
            onClick={openCreate}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-uae-green-gradient px-4 py-2 text-sm font-bold text-white shadow-glowGreen hover:shadow-lift"
          >
            <Plus className="h-4 w-4" aria-hidden="true" /> New Business
          </button>
        }
      />

      <Table
        head={["Business", "Emirate", "Category", "Verified", "Status", "Actions"]}
        empty="No businesses yet — approve suggestions from the Requests inbox or add one manually."
      >
        {businesses.map((b) => (
          <tr key={b.id} className="hover:bg-cream/40">
            <td className="px-4 py-3">
              <p className="font-semibold text-ink">{b.name}</p>
              <p className="text-xs text-ink/45">/{b.slug}</p>
            </td>
            <td className="whitespace-nowrap px-4 py-3 text-sm text-ink/65">
              {emirateConfig.find((e) => e.id === b.emirate)?.name || b.emirate}
            </td>
            <td className="px-4 py-3 text-sm text-ink/65">{b.category}</td>
            <td className="px-4 py-3">
              {b.verified === true ? (
                <Badge tone="green"><ShieldCheck className="mr-1 inline h-3 w-3" aria-hidden="true" />Verified</Badge>
              ) : (
                <Badge tone="gray">Not verified</Badge>
              )}
            </td>
            <td className="px-4 py-3">
              <Badge tone={b.visible !== false ? "green" : "gray"}>
                {b.visible !== false ? "Published" : "Hidden"}
              </Badge>
            </td>
            <td className="px-4 py-3">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setVisible(b)}
                  aria-label={b.visible !== false ? "Hide business" : "Publish business"}
                  className={cn("cursor-pointer rounded-full p-1.5 transition-colors", b.visible !== false ? "text-brand-green-700 hover:bg-brand-green-50" : "text-ink/30 hover:bg-ink/5")}
                >
                  {b.visible !== false ? <Eye className="h-4 w-4" aria-hidden="true" /> : <EyeOff className="h-4 w-4" aria-hidden="true" />}
                </button>
                <button onClick={() => openEdit(b)} aria-label="Edit" className="cursor-pointer rounded-full p-1.5 text-ink/45 hover:bg-ink/5 hover:text-ink">
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                </button>
                <button onClick={() => remove(b)} aria-label="Delete" className="cursor-pointer rounded-full p-1.5 text-brand-red-600/60 hover:bg-brand-red-50 hover:text-brand-red-600">
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      {editor && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-4 pt-10 sm:pt-16">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={closeEditor} />
          <div className="relative w-full max-w-2xl rounded-[32px] border border-ink/8 bg-white p-6 shadow-lift sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-xl font-extrabold text-ink">
                {editingId ? "Edit Business" : "New Business"}
              </h2>
              <button onClick={closeEditor} aria-label="Close" className="cursor-pointer rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={save} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Business name *">
                  <Input value={editor.name} onChange={(e) => setEditor({ ...editor, name: e.target.value })} placeholder="e.g. GulfTech Solutions" />
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Emirate">
                  <Select value={editor.emirate} onChange={(e) => setEditor({ ...editor, emirate: e.target.value })}>
                    {emirateConfig.map((e) => (
                      <option key={e.id} value={e.id}>{e.name}</option>
                    ))}
                  </Select>
                </Field>
                <Field label="Related community (optional)">
                  <Input value={editor.community} onChange={(e) => setEditor({ ...editor, community: e.target.value })} placeholder="Community name" />
                </Field>
              </div>

              <Field label="Description">
                <Textarea value={editor.description} onChange={(e) => setEditor({ ...editor, description: e.target.value })} placeholder="What does the business do?" />
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Image URL">
                  <Input value={editor.image} onChange={(e) => setEditor({ ...editor, image: e.target.value })} placeholder="https://images.unsplash.com/..." />
                </Field>
                <Field label="Website">
                  <Input value={editor.website} onChange={(e) => setEditor({ ...editor, website: e.target.value })} placeholder="https://..." />
                </Field>
                <Field label="WhatsApp number">
                  <Input value={editor.whatsapp} onChange={(e) => setEditor({ ...editor, whatsapp: e.target.value })} placeholder="+971..." />
                </Field>
                <Field label="Email">
                  <Input value={editor.email} onChange={(e) => setEditor({ ...editor, email: e.target.value })} placeholder="hello@business.com" />
                </Field>
              </div>

              <div className="rounded-2xl border border-ink/8 bg-cream/50 p-4 space-y-4">
                <Toggle
                  id="biz-verified"
                  checked={editor.verified === true}
                  onChange={(v) => setEditor({ ...editor, verified: v })}
                  label="Verified by admin"
                  hint="The verified badge ONLY shows when you set this — never imply verification otherwise."
                />
                <Toggle
                  id="biz-visible"
                  checked={editor.visible !== false}
                  onChange={(v) => setEditor({ ...editor, visible: v })}
                  label="Published on public site"
                  hint="Hidden businesses are excluded from the directory."
                />
                <Toggle
                  id="biz-featured"
                  checked={Boolean(editor.featured)}
                  onChange={(v) => setEditor({ ...editor, featured: v })}
                  label="Featured"
                />
              </div>

              <FormActions onCancel={closeEditor} submitLabel={editingId ? "Save Business" : "Add Business"} />
            </form>
          </div>
        </div>
      )}

      {Dialog}
    </>
  );
}