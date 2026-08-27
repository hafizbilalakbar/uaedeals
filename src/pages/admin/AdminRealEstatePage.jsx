import React, { useState } from "react";
import { Plus, Pencil, Trash2, X, Eye, EyeOff, Star } from "lucide-react";
import { AdminHeader, Card, Table, Badge, FormActions, useConfirm } from "./AdminUI";
import { Field, Input, Textarea, Toggle } from "../../components/ui/Field";
import { data } from "../../lib/data";
import { upsertRealEstateCommunity, deleteRealEstateCommunity, hideRealEstateCommunity, upsertRealEstatePackage } from "../../lib/store";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";
import { uid, cn } from "../../lib/utils";

export default function AdminRealEstatePage() {
  usePageMeta({ title: "Real Estate | UAE Deals Admin", noindex: true });
  const toast = useToast();
  const { confirm, Dialog } = useConfirm();
  const [editor, setEditor] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [pkgEditor, setPkgEditor] = useState(null);
  const [pkgEditId, setPkgEditId] = useState(null);
  const re = data.getRealEstate();
  const communities = re.communities;
  const rePackages = re.packages;

  const openCreate = () => { setEditingId(null); setEditor({ id: "", name: "", category: re.listingTypes[0].label, description: "", image: "", whatsappUrl: "", featured: false, visible: true, status: "pending", memberCount: null, memberCountVerifiedAt: null, order: communities.length + 1 }); };
  const openEdit = (c) => { setEditingId(c.id); setEditor({ ...c }); };
  const closeEditor = () => { setEditor(null); setEditingId(null); };

  const openPkgEdit = (p) => { setPkgEditId(p.id); setPkgEditor({ ...p, features: (p.features || []).join("\n") }); };
  const closePkgEditor = () => { setPkgEditor(null); setPkgEditId(null); };

  const save = (e) => {
    e.preventDefault();
    if (!editor.name.trim()) { toast.error("Community name is required."); return; }
    upsertRealEstateCommunity({ ...editor, id: editingId || editor.id || uid("re-"), name: editor.name.trim() });
    toast.success(editingId ? "Community updated." : "Community created.");
    closeEditor();
  };

  const savePkg = (e) => {
    e.preventDefault();
    if (!pkgEditor.name.trim()) { toast.error("Package name is required."); return; }
    upsertRealEstatePackage({ ...pkgEditor, name: pkgEditor.name.trim(), price: Number(pkgEditor.price) || 0, posts: Number(pkgEditor.posts) || 1, communityLimit: Number(pkgEditor.communityLimit) || 0, validityDays: Number(pkgEditor.validityDays) || 7, originalPrice: pkgEditor.originalPrice ? Number(pkgEditor.originalPrice) : null, features: String(pkgEditor.features || "").split("\n").map((s) => s.trim()).filter(Boolean) });
    toast.success(pkgEditId ? "Real Estate package updated." : "Real Estate package created.");
    closePkgEditor();
  };

  const remove = async (c) => {
    const ok = await confirm({ title: `Delete "${c.name}"?`, message: "This removes the property community from the Real Estate directory.", confirmLabel: "Delete" });
    if (ok) { deleteRealEstateCommunity(c.id); toast.success("Community deleted."); }
  };

  return (
    <>
      <AdminHeader title="Real Estate" description="Manage property communities, listing types and packages." actions={<button onClick={openCreate} className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-uae-green-gradient px-3.5 py-2 text-xs font-bold text-white shadow-glowGreen hover:shadow-lift sm:rounded-full sm:px-4 sm:text-sm"><Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> New Community</button>} />

      <div className="mb-4 grid gap-3 sm:mb-6 sm:gap-4 sm:grid-cols-2">
        <Card>
          <h3 className="text-sm font-bold text-ink">Listing types</h3>
          <ul className="mt-2 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">{re.listingTypes.map((lt) => (<Badge key={lt.id} tone="blue">{lt.label}</Badge>))}</ul>
        </Card>
        <Card>
          <h3 className="text-sm font-bold text-ink">Property packages</h3>
          <p className="mt-1 text-xs text-ink/50">{rePackages.length} packages · each editable below</p>
        </Card>
      </div>

      <div className="mb-8 rounded-2xl border border-ink/8 bg-white p-4 shadow-soft sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold text-ink">Real Estate Packages</h3>
            <p className="text-xs text-ink/55">Edit the property advertising plans — price, posts, community limit and validity.</p>
          </div>
          <button onClick={() => openPkgEdit({ id: "", name: "", price: 9.99, posts: 1, communityLimit: 1, validityDays: 7, badge: "", bestFor: "", description: "", features: [], featuredPlacement: false, priorityReview: false, unit: "per package" })} className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-uae-green-gradient px-3.5 py-2 text-xs font-bold text-white shadow-glowGreen hover:shadow-lift sm:rounded-full sm:px-4 sm:text-sm"><Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> New Package</button>
        </div>
        <Table head={["Package", "Price", "Posts / Communities", "Validity", "Actions"]} empty="No real estate packages.">
          {rePackages.map((p) => (
            <tr key={p.id} className="hover:bg-cream/40">
              <td className="px-3 py-2.5 sm:px-4 sm:py-3"><p className="font-semibold text-ink">{p.name}</p>{p.badge && <Badge tone="red">{p.badge}</Badge>}</td>
              <td className="px-3 py-2.5 sm:px-4 sm:py-3"><span className="font-extrabold text-ink">${p.price}</span><span className="ml-1 text-[11px] text-ink/45 sm:text-xs">{p.unit}</span></td>
              <td className="px-3 py-2.5 sm:px-4 sm:py-3"><span className="text-xs text-ink/70">{p.posts} posts</span><span className="ml-2 text-xs text-ink/50">· {p.communityLimit > 0 ? `up to ${p.communityLimit}` : "all"}</span></td>
              <td className="px-3 py-2.5 sm:px-4 sm:py-3"><span className="text-xs text-ink/70">{p.validityDays} days</span></td>
              <td className="px-3 py-2.5 sm:px-4 sm:py-3"><button onClick={() => openPkgEdit(p)} className="cursor-pointer rounded-full p-1.5 text-ink/45 hover:bg-ink/5 hover:text-ink"><Pencil className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button></td>
            </tr>
          ))}
        </Table>
      </div>

      <Table head={["Community", "Listing type", "Status", "Visibility", "Actions"]} empty="No property communities.">
        {communities.map((c) => (
          <tr key={c.id} className="hover:bg-cream/40">
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><p className="font-semibold text-ink">{c.name}</p><p className="text-[11px] text-ink/45 sm:text-xs">{c.description}</p></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><Badge>{c.category}</Badge></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><Badge tone={c.status === "active" ? "green" : "gray"}>{c.status}</Badge></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-1">
                <button onClick={() => hideRealEstateCommunity(c.id, c.visible !== false)} className={cn("cursor-pointer rounded-full p-1.5", c.visible !== false ? "text-brand-green-700 hover:bg-brand-green-50" : "text-ink/30 hover:bg-ink/5")}>
                  {c.visible !== false ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </button>
                {c.featured && <span className="text-amber-500"><Star className="h-4 w-4 fill-current" /></span>}
              </div>
            </td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-0.5">
                <button onClick={() => openEdit(c)} className="cursor-pointer rounded-full p-1.5 text-ink/45 hover:bg-ink/5 hover:text-ink"><Pencil className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                <button onClick={() => remove(c)} className="cursor-pointer rounded-full p-1.5 text-brand-red-600/60 hover:bg-brand-red-50 hover:text-brand-red-600"><Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      {pkgEditor && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-3 pt-8 sm:p-4 sm:pt-12">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={closePkgEditor} />
          <div className="relative w-full max-w-lg rounded-2xl border border-ink/8 bg-white p-4 shadow-lift sm:max-w-2xl sm:rounded-[32px] sm:p-6 sm:py-8">
            <div className="mb-4 flex items-center justify-between sm:mb-6">
              <h2 className="text-base font-extrabold text-ink sm:text-xl">{pkgEditId ? "Edit Real Estate Package" : "New Real Estate Package"}</h2>
              <button onClick={closePkgEditor} className="cursor-pointer rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={savePkg} className="space-y-4 sm:space-y-5">
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Name"><Input value={pkgEditor.name} onChange={(e) => setPkgEditor({ ...pkgEditor, name: e.target.value })} /></Field>
                <Field label="Price (USD)"><Input type="number" step="0.01" min="0" value={pkgEditor.price} onChange={(e) => setPkgEditor({ ...pkgEditor, price: Number(e.target.value) })} /></Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Best for"><Input value={pkgEditor.bestFor || ""} onChange={(e) => setPkgEditor({ ...pkgEditor, bestFor: e.target.value })} /></Field>
                <Field label="Badge label"><Input value={pkgEditor.badge || ""} onChange={(e) => setPkgEditor({ ...pkgEditor, badge: e.target.value })} placeholder="BEST VALUE" /></Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
                <Field label="Posts included"><Input type="number" min="1" value={pkgEditor.posts} onChange={(e) => setPkgEditor({ ...pkgEditor, posts: Number(e.target.value) })} /></Field>
                <Field label="Community limit (0 = all)"><Input type="number" min="0" value={pkgEditor.communityLimit} onChange={(e) => setPkgEditor({ ...pkgEditor, communityLimit: Number(e.target.value) })} /></Field>
                <Field label="Validity (days)"><Input type="number" min="1" value={pkgEditor.validityDays} onChange={(e) => setPkgEditor({ ...pkgEditor, validityDays: Number(e.target.value) })} /></Field>
              </div>
              <Field label="Description"><Textarea value={pkgEditor.description || ""} onChange={(e) => setPkgEditor({ ...pkgEditor, description: e.target.value })} /></Field>
              <Field label="Features (one per line)"><Textarea value={pkgEditor.features || ""} onChange={(e) => setPkgEditor({ ...pkgEditor, features: e.target.value })} /></Field>
              <div className="rounded-xl border border-ink/8 bg-cream/50 p-3 space-y-3 sm:rounded-2xl sm:p-4 sm:space-y-4">
                <Toggle id="repkg-featured" checked={Boolean(pkgEditor.featuredPlacement)} onChange={(v) => setPkgEditor({ ...pkgEditor, featuredPlacement: v })} label="Featured placement" />
                <Toggle id="repkg-priority" checked={Boolean(pkgEditor.priorityReview)} onChange={(v) => setPkgEditor({ ...pkgEditor, priorityReview: v })} label="Priority review" />
              </div>
              <FormActions onCancel={closePkgEditor} submitLabel={pkgEditId ? "Save Package" : "Create Package"} />
            </form>
          </div>
        </div>
      )}

      {editor && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-3 pt-8 sm:p-4 sm:pt-12">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={closeEditor} />
          <div className="relative w-full max-w-lg rounded-2xl border border-ink/8 bg-white p-4 shadow-lift sm:max-w-xl sm:rounded-[32px] sm:p-6 sm:py-8">
            <div className="mb-4 flex items-center justify-between sm:mb-6">
              <h2 className="text-base font-extrabold text-ink sm:text-xl">{editingId ? "Edit Community" : "New Property Community"}</h2>
              <button onClick={closeEditor} className="cursor-pointer rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={save} className="space-y-4 sm:space-y-5">
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Name *"><Input value={editor.name} onChange={(e) => setEditor({ ...editor, name: e.target.value })} /></Field>
                <Field label="Listing type">
                  <select value={editor.category} onChange={(e) => setEditor({ ...editor, category: e.target.value })} className="w-full cursor-pointer rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-sm font-medium text-ink shadow-soft outline-none focus:border-brand-green-700/40 sm:rounded-2xl sm:px-4 sm:py-3">
                    {re.listingTypes.map((lt) => (<option key={lt.id} value={lt.label}>{lt.label}</option>))}
                  </select>
                </Field>
              </div>
              <Field label="Description"><Textarea value={editor.description} onChange={(e) => setEditor({ ...editor, description: e.target.value })} /></Field>
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Image URL"><Input value={editor.image} onChange={(e) => setEditor({ ...editor, image: e.target.value })} /></Field>
                <Field label="WhatsApp link" hint="Empty = coming soon."><Input value={editor.whatsappUrl} onChange={(e) => setEditor({ ...editor, whatsappUrl: e.target.value })} /></Field>
              </div>
              <div className="rounded-xl border border-ink/8 bg-cream/50 p-3 space-y-3 sm:rounded-2xl sm:p-4 sm:space-y-4">
                <Toggle id="re-visible" checked={editor.visible !== false} onChange={(v) => setEditor({ ...editor, visible: v })} label="Visible on public site" />
                <Toggle id="re-featured" checked={Boolean(editor.featured)} onChange={(v) => setEditor({ ...editor, featured: v })} label="Featured" />
                <Field label="Status">
                  <select value={editor.status} onChange={(e) => setEditor({ ...editor, status: e.target.value })} className="w-full cursor-pointer rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-sm font-medium text-ink shadow-soft outline-none focus:border-brand-green-700/40 sm:rounded-2xl sm:px-4 sm:py-3">
                    <option value="pending">Pending</option>
                    <option value="active">Active — verified</option>
                  </select>
                </Field>
              </div>
              <FormActions onCancel={closeEditor} submitLabel={editingId ? "Save Community" : "Create Community"} />
            </form>
          </div>
        </div>
      )}
      {Dialog}
    </>
  );
}
