import React, { useState } from "react";
import { AdminHeader, Card } from "./AdminUI";
import { Field, Input, Textarea } from "../../components/ui/Field";
import { data } from "../../lib/data";
import { updateSettings } from "../../lib/store";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";

export default function AdminContentPage() {
  usePageMeta({ title: "Website Content | UAE Deals Admin", noindex: true });
  const toast = useToast();
  const site = data.getSite();
  const contact = data.getContact();
  const [form, setForm] = useState({
    site: { name: site.name, tagline: site.tagline, shortStatement: site.shortStatement, centralMessage: site.centralMessage, mission: site.mission, seoTitle: site.seoTitle, seoDescription: site.seoDescription },
    contact: { whatsappAdmin: contact.whatsappAdmin, whatsappPostAd: contact.whatsappPostAd, whatsappReport: contact.whatsappReport, whatsappBusiness: contact.whatsappBusiness, whatsappSupport: contact.whatsappSupport, email: contact.email },
  });
  const setSite = (k, v) => setForm((f) => ({ ...f, site: { ...f.site, [k]: v } }));
  const setContact = (k, v) => setForm((f) => ({ ...f, contact: { ...f.contact, [k]: v } }));
  const save = () => { updateSettings({ site: form.site, contact: form.contact }); toast.success("Content saved."); };

  return (
    <>
      <AdminHeader title="Website Content" description="Edit site copy, SEO text and public contact links." />
      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="text-sm font-extrabold text-ink sm:text-lg">Site copy</h3>
          <div className="mt-3 space-y-3 sm:mt-4 sm:space-y-4">
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              <Field label="Site name"><Input value={form.site.name} onChange={(e) => setSite("name", e.target.value)} /></Field>
              <Field label="Tagline"><Input value={form.site.tagline} onChange={(e) => setSite("tagline", e.target.value)} /></Field>
            </div>
            <Field label="Short statement"><Textarea value={form.site.shortStatement} onChange={(e) => setSite("shortStatement", e.target.value)} /></Field>
            <Field label="Central message"><Textarea value={form.site.centralMessage} onChange={(e) => setSite("centralMessage", e.target.value)} /></Field>
            <Field label="Mission"><Textarea value={form.site.mission} onChange={(e) => setSite("mission", e.target.value)} /></Field>
          </div>
        </Card>
        <div className="space-y-4 sm:space-y-6">
          <Card>
            <h3 className="text-sm font-extrabold text-ink sm:text-lg">SEO</h3>
            <div className="mt-3 space-y-3 sm:mt-4 sm:space-y-4">
              <Field label="SEO title"><Input value={form.site.seoTitle} onChange={(e) => setSite("seoTitle", e.target.value)} /></Field>
              <Field label="SEO description"><Textarea value={form.site.seoDescription} onChange={(e) => setSite("seoDescription", e.target.value)} /></Field>
            </div>
          </Card>
          <Card>
            <h3 className="text-sm font-extrabold text-ink sm:text-lg">Public contact links</h3>
            <p className="mt-1 text-[11px] text-ink/45 sm:text-xs">These are shown on the home page and Contact section.</p>
            <div className="mt-3 space-y-3 sm:mt-4 sm:space-y-4">
              {[["whatsappAdmin", "WhatsApp admin"], ["whatsappPostAd", "WhatsApp post-ad"], ["whatsappReport", "WhatsApp report"], ["whatsappBusiness", "WhatsApp business"], ["whatsappSupport", "WhatsApp support"], ["email", "Support email"]].map(([key, label]) => (
                <Field key={key} label={label}><Input value={form.contact[key]} onChange={(e) => setContact(key, e.target.value)} placeholder="https://wa.me/..." /></Field>
              ))}
            </div>
          </Card>
        </div>
      </div>
      <div className="mt-6 flex justify-end sm:mt-8"><button onClick={save} className="cursor-pointer rounded-xl bg-uae-green-gradient px-5 py-2.5 text-sm font-bold text-white shadow-glowGreen transition-shadow hover:shadow-lift sm:rounded-full sm:px-8 sm:py-3">Save All Content</button></div>
    </>
  );
}
