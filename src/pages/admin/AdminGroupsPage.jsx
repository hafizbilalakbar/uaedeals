import React, { useState } from "react";
import {
  Plus, Pencil, Copy, Trash2, Star, Eye, EyeOff, ArrowUp, ArrowDown, X, CheckSquare,
} from "lucide-react";
import { AdminHeader, Card, Table, Badge, FormActions, useConfirm } from "./AdminUI";
import { Field, Input, Select, Textarea, Toggle } from "../../components/ui/Field";
import { data } from "../../lib/data";
import { upsertGroup, deleteGroup, hideGroup, featureGroup, setGroupOrder } from "../../lib/store";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";
import { uid, cn } from "../../lib/utils";
import { categoryFilters } from "../../config/categories";
import { emirates as emirateConfig } from "../../config/emirates";

const COMMUNITY_TYPES = [{ id: "free", label: "Free Public" }, { id: "premium", label: "Premium" }, { id: "real-estate", label: "Real Estate" }];
const emptyGroup = { id: "", name: "", category: "Other", subcategory: "", emirate: "uae", communityType: "free", jobTier: "", description: "", image: "", whatsappUrl: "", featured: false, visible: true, status: "pending", memberCount: null, memberCountVerifiedAt: null, location: "UAE", tags: [], order: 0 };

export default function AdminGroupsPage() {
  usePageMeta({ title: "Groups | UAE Deals Admin", noindex: true });
  const toast = useToast();
  const { confirm, Dialog } = useConfirm();
  const [editor, setEditor] = useState(null);
  const [tagsText, setTagsText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [selected, setSelected] = useState(new Set());
  const groups = data.getGroups();

  const toggleSelected = (id) => setSelected((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleAll = () => setSelected((prev) => (prev.size === groups.length ? new Set() : new Set(groups.map((g) => g.id))));
  const bulk = (fn, message) => { selected.forEach((id) => fn(id)); toast.success(`${message} (${selected.size})`); setSelected(new Set()); };

  const openCreate = () => { setEditingId(null); setEditor({ ...emptyGroup }); setTagsText(""); };
  const openEdit = (g) => { setEditingId(g.id); setEditor({ ...g }); setTagsText((g.tags || []).join(", ")); };
  const closeEditor = () => { setEditor(null); setEditingId(null); setTagsText(""); };

  const save = (e) => {
    e.preventDefault();
    if (!editor.name.trim()) { toast.error("Group name is required."); return; }
    upsertGroup({ ...editor, id: editingId || (editor.id && editor.id.startsWith("cfg-") ? editor.id : uid("grp")), name: editor.name.trim(), tags: tagsText.split(",").map((t) => t.trim()).filter(Boolean), order: editor.order || 0 });
    toast.success(editingId ? "Group updated." : "Group created.");
    closeEditor();
  };

  const remove = async (g) => {
    const ok = await confirm({ title: `Delete "${g.name}"?`, message: "This removes the group from the directory.", confirmLabel: "Delete" });
    if (ok) { deleteGroup(g.id); toast.success("Group deleted."); }
  };

  const duplicate = (g) => { upsertGroup({ ...g, id: uid("grp"), name: `${g.name} (copy)`, featured: false }); toast.success("Group duplicated."); };
  const move = (g, dir) => {
    const ids = groups.map((x) => x.id);
    const idx = ids.indexOf(g.id);
    const target = idx + dir;
    if (target < 0 || target >= ids.length) return;
    [ids[idx], ids[target]] = [ids[target], ids[idx]];
    setGroupOrder(ids);
    toast.success("Order updated.");
  };

  return (
    <>
      <AdminHeader title="Groups" description="Manage WhatsApp communities in the public directory." actions={<button onClick={openCreate} className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-uae-green-gradient px-3.5 py-2 text-xs font-bold text-white shadow-glowGreen hover:shadow-lift sm:rounded-full sm:px-4 sm:text-sm"><Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> New Group</button>} />

      <Table head={["", "Order", "Group", "Emirate", "Type", "Status", "Visible", "Actions"]} empty="No groups yet.">
        {groups.map((g) => (
          <tr key={g.id} className="hover:bg-cream/40">
            <td className="whitespace-nowrap px-2 py-2.5 sm:px-2 sm:py-3"><input type="checkbox" aria-label={`Select ${g.name}`} checked={selected.has(g.id)} onChange={() => toggleSelected(g.id)} className="h-3.5 w-3.5 cursor-pointer accent-brand-green-700 sm:h-4 sm:w-4" /></td>
            <td className="whitespace-nowrap px-2 py-2.5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-0.5">
                <button onClick={() => move(g, -1)} className="cursor-pointer rounded-full p-1 text-ink/40 hover:bg-ink/5 hover:text-ink"><ArrowUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                <button onClick={() => move(g, 1)} className="cursor-pointer rounded-full p-1 text-ink/40 hover:bg-ink/5 hover:text-ink"><ArrowDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
              </div>
            </td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><p className="font-semibold text-ink">{g.name}</p><p className="text-[11px] text-ink/45 sm:text-xs">{g.subcategory || g.location}</p>{g.jobTier && <Badge tone="blue" className="mt-1">{g.jobTier}</Badge>}</td>
            <td className="whitespace-nowrap px-3 py-2.5 text-xs text-ink/65 sm:px-4 sm:py-3">{emirateConfig.find((e) => e.id === g.emirate)?.name || (g.emirate === "uae" ? "UAE-wide" : g.emirate)}</td>
            <td className="whitespace-nowrap px-3 py-2.5 sm:px-4 sm:py-3"><Badge tone={g.communityType === "premium" ? "amber" : "gray"}>{COMMUNITY_TYPES.find((t) => t.id === g.communityType)?.label || g.communityType}</Badge></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3"><Badge tone={g.status === "active" ? "green" : "gray"}>{g.status}</Badge></td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-1">
                <button onClick={() => hideGroup(g.id, !(g.visible !== false))} className={cn("cursor-pointer rounded-full p-1.5 transition-colors", g.visible !== false ? "text-brand-green-700 hover:bg-brand-green-50" : "text-ink/30 hover:bg-ink/5")}>
                  {g.visible !== false ? <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <EyeOff className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
                </button>
                <button onClick={() => featureGroup(g.id, !g.featured)} className={cn("cursor-pointer rounded-full p-1.5 transition-colors", g.featured ? "text-amber-500 hover:bg-amber-50" : "text-ink/30 hover:bg-ink/5")}>
                  <Star className={cn("h-3.5 w-3.5 sm:h-4 sm:w-4", g.featured && "fill-current")} />
                </button>
              </div>
            </td>
            <td className="px-3 py-2.5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-0.5">
                <button onClick={() => openEdit(g)} className="cursor-pointer rounded-full p-1.5 text-ink/45 hover:bg-ink/5 hover:text-ink"><Pencil className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                <button onClick={() => duplicate(g)} className="cursor-pointer rounded-full p-1.5 text-ink/45 hover:bg-ink/5 hover:text-ink"><Copy className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
                <button onClick={() => remove(g)} className="cursor-pointer rounded-full p-1.5 text-brand-red-600/60 hover:bg-brand-red-50 hover:text-brand-red-600"><Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" /></button>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      {selected.size > 0 && (
        <Card className="mt-3 sm:mt-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button type="button" onClick={toggleAll} className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-ink sm:text-sm">
              <CheckSquare className="h-3.5 w-3.5 text-brand-green-700 sm:h-4 sm:w-4" /> {selected.size} selected
            </button>
            <div className="ml-auto flex flex-wrap items-center gap-1.5 sm:gap-2">
              <button type="button" onClick={() => bulk((id) => hideGroup(id, false), "Shown")} className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-ink/10 bg-white px-2.5 py-1.5 text-[11px] font-bold text-ink/75 transition-colors hover:border-brand-green-700/35 sm:rounded-full sm:px-3.5 sm:text-sm">Show</button>
              <button type="button" onClick={() => bulk((id) => hideGroup(id, true), "Hidden")} className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-ink/10 bg-white px-2.5 py-1.5 text-[11px] font-bold text-ink/75 transition-colors hover:border-brand-green-700/35 sm:rounded-full sm:px-3.5 sm:text-sm">Hide</button>
              <button type="button" onClick={() => bulk((id) => upsertGroup({ ...(data.getGroupById(id) || { id }), communityType: "premium" }), "Set to Premium")} className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-ink/10 bg-white px-2.5 py-1.5 text-[11px] font-bold text-ink/75 transition-colors hover:border-brand-green-700/35 sm:rounded-full sm:px-3.5 sm:text-sm">Premium</button>
              <button type="button" onClick={() => setSelected(new Set())} className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-brand-red-700 hover:bg-brand-red-50 sm:rounded-full sm:px-3 sm:text-sm"><X className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Clear</button>
            </div>
          </div>
        </Card>
      )}

      {editor && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto p-3 pt-8 sm:p-4 sm:pt-12">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={closeEditor} />
          <div className="relative w-full max-w-lg rounded-2xl border border-ink/8 bg-white p-4 shadow-lift sm:max-w-2xl sm:rounded-[32px] sm:p-6 sm:py-8">
            <div className="mb-4 flex items-center justify-between sm:mb-6">
              <h2 className="text-base font-extrabold text-ink sm:text-xl">{editingId ? "Edit Group" : "New Group"}</h2>
              <button onClick={closeEditor} className="cursor-pointer rounded-full p-1.5 text-ink/40 hover:bg-ink/5 hover:text-ink"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={save} className="space-y-4 sm:space-y-5">
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Name *"><Input value={editor.name} onChange={(e) => setEditor({ ...editor, name: e.target.value })} placeholder="e.g. Dubai Cars & Bikes" /></Field>
                <Field label="Category"><Select value={editor.category} onChange={(e) => setEditor({ ...editor, category: e.target.value })}>{categoryFilters.filter((f) => f !== "All").map((c) => (<option key={c} value={c}>{c}</option>))}</Select></Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
                <Field label="Emirate"><Select value={editor.emirate} onChange={(e) => setEditor({ ...editor, emirate: e.target.value })}><option value="uae">UAE-wide</option>{emirateConfig.map((e) => (<option key={e.id} value={e.id}>{e.name}</option>))}</Select></Field>
                <Field label="Community type"><Select value={editor.communityType} onChange={(e) => setEditor({ ...editor, communityType: e.target.value })}>{COMMUNITY_TYPES.map((t) => (<option key={t.id} value={t.id}>{t.label}</option>))}</Select></Field>
                <Field label="Job tier"><Select value={editor.jobTier || ""} onChange={(e) => setEditor({ ...editor, jobTier: e.target.value })}><option value="">No tier</option>{COMMUNITY_TYPES.map((t) => (<option key={t.id} value={t.id}>{t.label}</option>))}</Select></Field>
              </div>
              <Field label="Subcategory"><Input value={editor.subcategory} onChange={(e) => setEditor({ ...editor, subcategory: e.target.value })} placeholder="e.g. For Sale & Rent" /></Field>
              <Field label="Description"><Textarea value={editor.description} onChange={(e) => setEditor({ ...editor, description: e.target.value })} placeholder="Short community description." /></Field>
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Image URL"><Input value={editor.image} onChange={(e) => setEditor({ ...editor, image: e.target.value })} placeholder="https://images.unsplash.com/..." /></Field>
                <Field label="Location"><Input value={editor.location} onChange={(e) => setEditor({ ...editor, location: e.target.value })} placeholder="UAE" /></Field>
              </div>
              <Field label="WhatsApp link" hint="Only a real invite link."><Input value={editor.whatsappUrl} onChange={(e) => setEditor({ ...editor, whatsappUrl: e.target.value })} placeholder="https://chat.whatsapp.com/..." /></Field>
              <Field label="Tags (comma separated)"><Input value={tagsText} onChange={(e) => setTagsText(e.target.value)} placeholder="cars, bikes, dubai" /></Field>
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <Field label="Member count" hint="Only verified numbers."><Input type="number" min="0" value={editor.memberCount ?? ""} onChange={(e) => setEditor({ ...editor, memberCount: e.target.value === "" ? null : Number(e.target.value) })} placeholder="Leave empty if not verified" /></Field>
                <Field label="Verified on (date)"><Input type="date" value={editor.memberCountVerifiedAt || ""} onChange={(e) => setEditor({ ...editor, memberCountVerifiedAt: e.target.value })} /></Field>
              </div>
              <div className="rounded-xl border border-ink/8 bg-cream/50 p-3 space-y-3 sm:rounded-2xl sm:p-4 sm:space-y-4">
                <Toggle id="grp-visible" checked={editor.visible !== false} onChange={(v) => setEditor({ ...editor, visible: v })} label="Visible on public site" hint="Hidden groups are excluded from the public directory." />
                <Toggle id="grp-featured" checked={Boolean(editor.featured)} onChange={(v) => setEditor({ ...editor, featured: v })} label="Featured" hint="Featured groups appear in the carousel." />
                <Field label="Status"><Select value={editor.status} onChange={(e) => setEditor({ ...editor, status: e.target.value })}><option value="pending">Pending — Joining soon</option><option value="active">Active — verified</option></Select></Field>
              </div>
              <FormActions onCancel={closeEditor} submitLabel={editingId ? "Save Group" : "Create Group"} />
            </form>
          </div>
        </div>
      )}
      {Dialog}
    </>
  );
}
