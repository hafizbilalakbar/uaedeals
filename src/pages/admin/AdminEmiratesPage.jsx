import React, { useState } from "react";
import { Plus, Pencil, Trash2, Eye, EyeOff, ArrowUp, ArrowDown, X, MapPin } from "lucide-react";
import { AdminHeader, Card, Table, FormActions, useConfirm } from "./AdminUI";
import { Field, Input, Select, Textarea, Toggle } from "../../components/ui/Field";
import { data } from "../../lib/data";
import { upsertEmirate, deleteEmirate, hideEmirate, setEmirateOrder } from "../../lib/store";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";
import { uid, slugify, cn } from "../../lib/utils";

const emptyEmirate = { id: "", slug: "", name: "", order: 0, tagline: "", positioning: "", image: "", accent: "", population: "", glance: "", categories: [], featuredCategories: [] };

export default function AdminEmiratesPage() {
  usePageMeta({ title: "Emirates | UAE Deals Admin", noindex: true });
  const toast = useToast();
  const { confirm, Dialog } = useConfirm();
  const [editor, setEditor] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const emirates = data.getEmirates();
  const categories = data.getCategories();

  const openCreate = () => { setEditingId(null); setEditor({ ...emptyEmirate, order: emirates.length + 1 }); };
  const openEdit = (e) => { setEditingId(e.id); setEditor({ ...e }); };
  const closeEditor = () => { setEditor(null); setEditingId(null); };
  const toggleIn = (key, value) => setEditor((ed) => { const list = ed[key] || []; return { ...ed, [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] }; });

  const save = (e) => {
    e.preventDefault();
    if (!editor.name.trim()) { toast.error("Emirate name is required."); return; }
    upsertEmirate({ ...editor, id: editingId || (editor.id || uid("emi")), slug: editor.slug.trim() || slugify(editor.name), name: editor.name.trim(), order: editor.order || 0 });
    toast.success(editingId ? "Emirate updated." : "Emirate added.");
    closeEditor();
  };

  const remove = async (e) => {
    const ok = await confirm({ title: `Remove "${e.name}"?`, message: "This removes the emirate from the network.", confirmLabel: "Remove" });
    if (ok) { deleteEmirate(e.id); toast.success("Emirate removed."); }
  };

  const move = (e, dir) => {
    const ids = emirates.map((x) => x.id);
    const idx = ids.indexOf(e.id);
    const target = idx + dir;
    if (target < 0 || target >= ids.length) return;
    [ids[idx], ids[target]] = [ids[target], ids[idx]];
    setEmirateOrder(ids);
    toast.success("Order updated.");
  };

  return (
    <>
      <AdminHeader title="Emirates — Network Builder" description="Manage emirates that drive the emirate-first network." actions={<button onClick={openCreate} className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-uae-green-gradient px-3.5 py-2 text-xs font-bold text-white shadow-glowGreen hover:shadow-lift sm:rounded-full sm:px-4 sm:text-sm"><Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" /> New Emirate</button>} />
      <Table head={["Order", "Emirate", "Population", "Categories", "Visible", "Actions"]} empty="No emirates yet.">
        {emirates.map((e) => (
          <tr key={e.id} className="hover:bg-cream/40">
            <td className="whitespace-nowrap px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-0.5">
                <button onClick={() => move(e, -1)} aria-label="Move up" className="cursor-pointer rounded-full p-1 text-ink/40 hover:bg-ink/5 hover:text-ink"><ArrowUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                <button onClick={() => move(e, 1)} aria-label="Move down" className="cursor-pointer rounded-full p-1 text-ink/40 hover:bg-ink/5 hover:text-ink"><ArrowDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
              </div>
            </td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><p className="font-semibold text-ink">{e.name}</p><p className="text-[11px] text-ink/45 sm:text-xs">/{e.slug}</p></td>
            <td className="whitespace-nowrap px-3 py-2.5 text-xs text-ink/65 sm:px-4 sm:py-3">{e.population || "—"}</td>
            <td className="px-3 py-2.5 text-xs text-ink/65 sm:px-4 sm:py-3">{(e.categories || []).length} cats</td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3">
              <button onClick={() => hideEmirate(e.id, e.visible !== false)} className={cn("cursor-pointer rounded-full p-1.5 transition-colors", e.visible !== false ? "text-brand-green-700 hover:bg-brand-green-50" : "text-ink/30 hover:bg-ink/5")}>
                {e.visible !== false ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </button>
            </td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-0.5">
                <button onClick={() => openEdit(e)} className="cursor-pointer rounded-full p-1.5 text-ink/45 hover:bg-ink/5 hover:text-ink"><Pencil className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                <button onClick={() => remove(e)} className="cursor-pointer rounded-full p-1.5 text-brand-red-600/60 hover:bg-brand-red-50 hover:text-brand-red-600"><Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      {editor && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-3 pt-8 sm:p-4 sm:pt-12">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={closeEditor} />
          <div className="relative w-full max-w-2xl rounded-2xl border border-ink/8 bg-white p-4 shadow-lift sm:max-w-3xl sm:rounded-[32px] sm:p-6 sm:py-8">
            <div className="mb-4 flex items-center justify-between sm:mb-6">
              <h2 className="text-base font-extrabold text-ink sm:text-xl">{editingId ? "Edit Emirate" : "New Emirate"}</h2>
              <button onClick={closeEditor} className="cursor-pointer rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={save} className="space-y-4 sm:space-y-5">
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Name *"><Input value={editor.name} onChange={(ev) => setEditor({ ...editor, name: ev.target.value, slug: editingId ? editor.slug : slugify(ev.target.value) })} placeholder="e.g. Dubai" /></Field>
                <Field label="Slug"><Input value={editor.slug} onChange={(ev) => setEditor({ ...editor, slug: slugify(ev.target.value) })} placeholder="dubai" /></Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
                <Field label="Tagline"><Input value={editor.tagline} onChange={(ev) => setEditor({ ...editor, tagline: ev.target.value })} placeholder="The UAE's largest community network" /></Field>
                <Field label="Population"><Input value={editor.population} onChange={(ev) => setEditor({ ...editor, population: ev.target.value })} placeholder="≈3.6M" /></Field>
                <Field label="Glance"><Input value={editor.glance} onChange={(ev) => setEditor({ ...editor, glance: ev.target.value })} placeholder="Global hub" /></Field>
              </div>
              <Field label="Positioning"><Textarea value={editor.positioning} onChange={(ev) => setEditor({ ...editor, positioning: ev.target.value })} placeholder="Short description shown on the emirate page." /></Field>
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Image URL"><Input value={editor.image} onChange={(ev) => setEditor({ ...editor, image: ev.target.value })} placeholder="https://images.unsplash.com/..." /></Field>
                <Field label="Accent URL"><Input value={editor.accent} onChange={(ev) => setEditor({ ...editor, accent: ev.target.value })} placeholder="https://images.unsplash.com/..." /></Field>
              </div>
              <div className="rounded-xl border border-ink/8 bg-cream/50 p-3 sm:rounded-2xl sm:p-4">
                <p className="text-xs font-bold text-ink sm:text-sm">Categories for this emirate</p>
                <p className="mt-0.5 text-[11px] text-ink/45 sm:text-xs">These become communities and appear on the emirate page.</p>
                <div className="mt-2 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
                  {categories.map((c) => (<button key={c.id} type="button" onClick={() => toggleIn("categories", c.id)} className={cn("cursor-pointer rounded-lg px-2.5 py-1 text-[12px] font-semibold transition-colors sm:rounded-full sm:px-3.5 sm:text-[13px]", (editor.categories || []).includes(c.id) ? "bg-uae-green-gradient text-white shadow-glowGreen" : "border border-ink/10 bg-white text-ink/65 hover:border-brand-green-700/35")}>{c.name}</button>))}
                </div>
              </div>
              <div className="rounded-xl border border-ink/8 bg-cream/50 p-3 sm:rounded-2xl sm:p-4">
                <p className="text-xs font-bold text-ink sm:text-sm">Featured categories</p>
                <div className="mt-2 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
                  {(editor.categories || []).map((id) => { const c = categories.find((x) => x.id === id); if (!c) return null; return (<button key={id} type="button" onClick={() => toggleIn("featuredCategories", id)} className={cn("cursor-pointer rounded-lg px-2.5 py-1 text-[12px] font-semibold transition-colors sm:rounded-full sm:px-3.5 sm:text-[13px]", (editor.featuredCategories || []).includes(id) ? "bg-uae-red-gradient text-white shadow-glowRed" : "border border-ink/10 bg-white text-ink/65 hover:border-brand-red-600/35")}>{c.name}</button>); })}
                  {(editor.categories || []).length === 0 && <p className="text-[11px] text-ink/40 sm:text-xs">Add categories first.</p>}
                </div>
              </div>
              <div className="rounded-xl border border-ink/8 bg-cream/50 p-3 space-y-3 sm:rounded-2xl sm:p-4 sm:space-y-4">
                <Toggle id="emi-visible" checked={editor.visible !== false} onChange={(v) => setEditor({ ...editor, visible: v })} label="Visible on public site" hint="Hidden emirates are excluded from the mega menu." />
                <Field label="Order"><Input type="number" value={editor.order} onChange={(ev) => setEditor({ ...editor, order: Number(ev.target.value) || 0 })} /></Field>
              </div>
              <FormActions onCancel={closeEditor} submitLabel={editingId ? "Save Emirate" : "Add Emirate"} />
            </form>
          </div>
        </div>
      )}
      <p className="mt-3 flex items-center gap-1.5 text-[11px] text-ink/45 sm:mt-4 sm:text-xs"><MapPin className="h-3 w-3 text-brand-green-700 sm:h-3.5 sm:w-3.5" /> Population figures are approximate official estimates.</p>
      {Dialog}
    </>
  );
}
