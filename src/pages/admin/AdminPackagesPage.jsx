import React, { useState } from "react";
import { Pencil, X, Plus } from "lucide-react";
import { AdminHeader, Table, Badge, FormActions } from "./AdminUI";
import { Field, Input, Textarea, Toggle } from "../../components/ui/Field";
import { data } from "../../lib/data";
import { upsertPackage, updateSettings } from "../../lib/store";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";
import { cn } from "../../lib/utils";

export default function AdminPackagesPage() {
  usePageMeta({ title: "Ad Packages | UAE Deals Admin", noindex: true });
  const toast = useToast();
  const packages = data.getPackages();
  const [editor, setEditor] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [promo, setPromo] = useState(data.getPromotion());

  const openEdit = (p) => { setEditingId(p.id); setEditor({ ...p, features: (p.features || []).join("\n") }); };
  const closeEditor = () => { setEditor(null); setEditingId(null); };

  const save = (e) => {
    e.preventDefault();
    if (!editor.name.trim()) { toast.error("Package name is required."); return; }
    if (Number(editor.price) > 10) { toast.error("No package may exceed $10."); return; }
    upsertPackage({ ...editor, name: editor.name.trim(), price: Number(editor.price) || 0, posts: Number(editor.posts) || 1, communityLimit: Number(editor.communityLimit) || 0, validityDays: Number(editor.validityDays) || 7, originalPrice: editor.originalPrice ? Number(editor.originalPrice) : null, features: String(editor.features || "").split("\n").map((s) => s.trim()).filter(Boolean) });
    toast.success("Package saved.");
    closeEditor();
  };

  const savePromo = () => { updateSettings({ promotion: promo }); toast.success("Promotion saved."); };

  return (
    <>
      <AdminHeader title="Ad Packages" description="Edit affordable packages (none above $10), badges and launch promotion." />

      <div className="mb-4 rounded-xl border border-brand-red-600/20 bg-brand-red-50/40 p-3 sm:mb-6 sm:rounded-3xl sm:p-5">
        <h3 className="text-sm font-bold text-ink">Launch promotion</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 sm:mt-4 sm:gap-4">
          <Toggle id="promo-active" checked={Boolean(promo.active)} onChange={(v) => setPromo({ ...promo, active: v })} label="Promotion active" hint="When active, promo pricing shows." />
          <Toggle id="promo-show" checked={Boolean(promo.showOriginalPrice)} onChange={(v) => setPromo({ ...promo, showOriginalPrice: v })} label="Show original price" hint="Cross out original price." />
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3 sm:mt-4 sm:gap-4">
          <Field label="Promo label"><Input value={promo.label || ""} onChange={(e) => setPromo({ ...promo, label: e.target.value })} /></Field>
          <Field label="Promo text"><Input value={promo.text || ""} onChange={(e) => setPromo({ ...promo, text: e.target.value })} /></Field>
          <Field label="CTA link"><Input value={promo.href || ""} onChange={(e) => setPromo({ ...promo, href: e.target.value })} /></Field>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 sm:mt-4 sm:gap-4">
          <Field label="Ends at" hint="Only set a real end date."><Input type="datetime-local" value={promo.endsAt ? new Date(promo.endsAt).toISOString().slice(0, 16) : ""} onChange={(e) => setPromo({ ...promo, endsAt: e.target.value ? new Date(e.target.value).toISOString() : null })} /></Field>
          <div className="flex items-end pb-1"><button onClick={() => setPromo({ ...promo, endsAt: null })} className="cursor-pointer rounded-lg border border-ink/12 bg-white px-3 py-1.5 text-[11px] font-semibold text-ink/60 transition-colors hover:text-brand-red-600 sm:rounded-full sm:px-4 sm:text-xs">Clear end date</button></div>
        </div>
        <div className="mt-3 flex justify-end sm:mt-4"><button onClick={savePromo} className="cursor-pointer rounded-xl bg-uae-green-gradient px-4 py-2 text-xs font-bold text-white shadow-glowGreen hover:shadow-lift sm:rounded-full sm:px-6 sm:py-2.5 sm:text-sm">Save Promotion</button></div>
      </div>

      <Table head={["Package", "Price", "Popularity", "Status", "Actions"]} empty="No packages.">
        {packages.map((p) => (
          <tr key={p.id} className="hover:bg-cream/40">
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><p className="font-semibold text-ink">{p.name}</p><p className="text-[11px] text-ink/45 sm:text-xs">{p.bestFor}</p></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><span className="font-extrabold text-ink">${p.price}</span><span className="ml-1 text-[11px] text-ink/45 sm:text-xs">{p.unit}</span></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><div className="flex gap-1">{p.popular && <Badge tone="green">Popular</Badge>}{p.recommended && <Badge tone="red">Rec</Badge>}</div></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><Badge tone={p.status === "active" ? "green" : "gray"}>{p.status}</Badge></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><button onClick={() => openEdit(p)} className="cursor-pointer rounded-full p-1.5 text-ink/45 hover:bg-ink/5 hover:text-ink"><Pencil className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button></td>
          </tr>
        ))}
      </Table>

      {editor && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-3 pt-8 sm:p-4 sm:pt-12">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={closeEditor} />
          <div className="relative w-full max-w-lg rounded-2xl border border-ink/8 bg-white p-4 shadow-lift sm:max-w-2xl sm:rounded-[32px] sm:p-6 sm:py-8">
            <div className="mb-4 flex items-center justify-between sm:mb-6">
              <h2 className="text-base font-extrabold text-ink sm:text-xl">Edit — {editor.name}</h2>
              <button onClick={closeEditor} className="cursor-pointer rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={save} className="space-y-4 sm:space-y-5">
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Name"><Input value={editor.name} onChange={(e) => setEditor({ ...editor, name: e.target.value })} /></Field>
                <Field label="Price (USD, max $10)"><Input type="number" step="0.01" min="0" max="10" value={editor.price} onChange={(e) => setEditor({ ...editor, price: Number(e.target.value) })} /></Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Unit"><Input value={editor.unit || ""} onChange={(e) => setEditor({ ...editor, unit: e.target.value })} placeholder="per package" /></Field>
                <Field label="Best for"><Input value={editor.bestFor || ""} onChange={(e) => setEditor({ ...editor, bestFor: e.target.value })} /></Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
                <Field label="Posts included"><Input type="number" min="1" value={editor.posts} onChange={(e) => setEditor({ ...editor, posts: Number(e.target.value) })} /></Field>
                <Field label="Community limit (0 = all)"><Input type="number" min="0" value={editor.communityLimit} onChange={(e) => setEditor({ ...editor, communityLimit: Number(e.target.value) })} /></Field>
                <Field label="Validity (days)"><Input type="number" min="1" value={editor.validityDays} onChange={(e) => setEditor({ ...editor, validityDays: Number(e.target.value) })} /></Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Badge label"><Input value={editor.badge || ""} onChange={(e) => setEditor({ ...editor, badge: e.target.value })} placeholder="BEST VALUE" /></Field>
                <Field label="Original price (promo)"><Input type="number" step="0.01" min="0" value={editor.originalPrice || ""} onChange={(e) => setEditor({ ...editor, originalPrice: e.target.value ? Number(e.target.value) : null })} /></Field>
              </div>
              <Field label="Description"><Textarea value={editor.description || ""} onChange={(e) => setEditor({ ...editor, description: e.target.value })} /></Field>
              <Field label="Features (one per line)"><Textarea value={editor.features || ""} onChange={(e) => setEditor({ ...editor, features: e.target.value })} /></Field>
              <div className="rounded-xl border border-ink/8 bg-cream/50 p-3 space-y-3 sm:rounded-2xl sm:p-4 sm:space-y-4">
                <Toggle id="pkg-featured" checked={Boolean(editor.featuredPlacement)} onChange={(v) => setEditor({ ...editor, featuredPlacement: v })} label="Featured placement" />
                <Toggle id="pkg-priority" checked={Boolean(editor.priorityReview)} onChange={(v) => setEditor({ ...editor, priorityReview: v })} label="Priority review" />
              </div>
              <FormActions onCancel={closeEditor} submitLabel="Save Package" />
            </form>
          </div>
        </div>
      )}
    </>
  );
}
