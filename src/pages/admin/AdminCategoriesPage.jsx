import React, { useState } from "react";
import { Plus, Pencil, Trash2, X, Eye, EyeOff } from "lucide-react";
import { AdminHeader, Table, Badge, FormActions, useConfirm } from "./AdminUI";
import { Field, Input, Textarea, Toggle } from "../../components/ui/Field";
import { data } from "../../lib/data";
import { upsertCategory, deleteCategory, hideCategory } from "../../lib/store";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";
import { uid, cn } from "../../lib/utils";

export default function AdminCategoriesPage() {
  usePageMeta({ title: "Categories | UAE Deals Admin", noindex: true });
  const toast = useToast();
  const { confirm, Dialog } = useConfirm();
  const [editor, setEditor] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const categories = data.getCategories();

  const openCreate = () => { setEditingId(null); setEditor({ id: "", name: "", filter: "Other", icon: "Tag", description: "", subcategories: [] }); };
  const openEdit = (c) => { setEditingId(c.id); setEditor({ ...c, subcategories: (c.subcategories || []).join(", ") }); };
  const closeEditor = () => { setEditor(null); setEditingId(null); };

  const save = (e) => {
    e.preventDefault();
    if (!editor.name.trim()) { toast.error("Category name is required."); return; }
    upsertCategory({ ...editor, id: editingId || editor.id || uid("cat"), name: editor.name.trim(), subcategories: String(editor.subcategories || "").split(",").map((s) => s.trim()).filter(Boolean) });
    toast.success(editingId ? "Category updated." : "Category created.");
    closeEditor();
  };

  const remove = async (c) => {
    const ok = await confirm({ title: `Delete "${c.name}"?`, message: "Groups using this category will keep their label.", confirmLabel: "Delete" });
    if (ok) { deleteCategory(c.id); toast.success("Category deleted."); }
  };

  return (
    <>
      <AdminHeader title="Categories" description="Community categories used for filtering and organization." actions={<button onClick={openCreate} className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-uae-green-gradient px-3.5 py-2 text-xs font-bold text-white shadow-glowGreen hover:shadow-lift sm:rounded-full sm:px-4 sm:text-sm"><Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> New Category</button>} />
      <Table head={["Category", "Filter", "Subcategories", "Visibility", "Actions"]} empty="No categories.">
        {categories.map((c) => (
          <tr key={c.id} className="hover:bg-cream/40">
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><p className="font-semibold text-ink">{c.name}</p><p className="text-[11px] text-ink/45 sm:text-xs">{c.id}</p></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><Badge>{c.filter}</Badge></td>
            <td className="px-3 py-2.5 text-xs text-ink/60 sm:px-4 sm:py-3">{(c.subcategories || []).join(", ") || "—"}</td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><button onClick={() => hideCategory(c.id, true)} className="cursor-pointer rounded-full p-1.5 text-ink/30 hover:bg-ink/5 hover:text-ink"><Eye className="h-4 w-4" /></button></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3">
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
          <div className="relative w-full max-w-lg rounded-2xl border border-ink/8 bg-white p-4 shadow-lift sm:max-w-xl sm:rounded-[32px] sm:p-6 sm:py-8">
            <div className="mb-4 flex items-center justify-between sm:mb-6">
              <h2 className="text-base font-extrabold text-ink sm:text-xl">{editingId ? "Edit Category" : "New Category"}</h2>
              <button onClick={closeEditor} className="cursor-pointer rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={save} className="space-y-4 sm:space-y-5">
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Name *"><Input value={editor.name} onChange={(e) => setEditor({ ...editor, name: e.target.value })} /></Field>
                <Field label="Filter group"><Input value={editor.filter} onChange={(e) => setEditor({ ...editor, filter: e.target.value })} placeholder="e.g. Other" /></Field>
              </div>
              <Field label="Description"><Textarea value={editor.description} onChange={(e) => setEditor({ ...editor, description: e.target.value })} /></Field>
              <Field label="Subcategories (comma separated)"><Input value={editor.subcategories} onChange={(e) => setEditor({ ...editor, subcategories: e.target.value })} /></Field>
              <FormActions onCancel={closeEditor} submitLabel={editingId ? "Save Category" : "Create Category"} />
            </form>
          </div>
        </div>
      )}
      {Dialog}
    </>
  );
}
