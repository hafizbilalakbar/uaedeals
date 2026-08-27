import React, { useEffect, useState } from "react";
import { Mail, MessageCircle, Headphones, ShieldAlert, Send } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import { Field, Input, Select, Textarea } from "../components/ui/Field";
import Button from "../components/ui/Button";
import { useToast } from "../components/ui/Toast";
import { data } from "../lib/data";
import { WhatsAppService, EmailService, AnalyticsService } from "../lib/services";
import { usePageMeta } from "../lib/seo";

export default function ContactPage() {
  usePageMeta({
    title: "Contact | UAE Deals",
    description: "Contact UAE Deals — get support, report a problem, or ask about advertising.",
  });

  const toast = useToast();
  const [form, setForm] = useState({ name: "", contact: "", topic: "General Support", message: "" });

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "contact" });
  }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const message = () =>
    [
      `UAE DEALS — ${form.topic}`,
      "",
      `Name: ${form.name || "—"}`,
      `Contact: ${form.contact || "—"}`,
      "",
      form.message,
    ].join("\n");

  const openWhatsApp = () => {
    const dest = data.getDestinations();
    const url = WhatsAppService.build(dest.whatsapp, message());
    window.open(url, "_blank", "noopener,noreferrer");
    AnalyticsService.track("whatsapp_cta_click", { context: "contact-form" });
    toast.success("WhatsApp opened with your message pre-filled.");
  };

  const openEmail = () => {
    const dest = data.getDestinations();
    const url = EmailService.mailto(dest.email, `UAE Deals — ${form.topic}`, message());
    window.open(url, "_blank", "noopener,noreferrer");
    AnalyticsService.track("contact_click", { context: "contact-form" });
    toast.success("Your email app opened with the message ready.");
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We're Here to Help"
        description="Questions, support requests or a problem to report — reach the admin directly."
      />

      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">Contact Options</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">
                Choose a topic and send your message — it opens in WhatsApp or your email app ready to go.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  { icon: Headphones, title: "WhatsApp Admin", text: "Direct line to the UAE Deals admin." },
                  { icon: Send, title: "Post an Advertisement", text: "Submit your ad for admin review." },
                  { icon: ShieldAlert, title: "Report a Problem", text: "Flag suspicious or violating content." },
                  { icon: Mail, title: "Email Support", text: "Prefer email? We read every message." },
                ].map((o) => (
                  <div key={o.title} className="flex items-start gap-4 rounded-2xl border border-ink/8 bg-white p-4 shadow-soft">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#25D366]/12 text-[#0B6B3B]">
                      <o.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[15px] font-bold text-ink">{o.title}</h3>
                      <p className="text-[13px] text-ink/55">{o.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-[13px] leading-relaxed text-ink/45">
                UAE Deals is an independent community network and is not owned by or affiliated with WhatsApp.
              </p>
            </div>

            <div className="rounded-[32px] border border-ink/8 bg-white p-6 shadow-soft sm:p-8">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">Send a Message</h2>
              <p className="mt-1 text-sm text-ink/55">Write your message and choose how to send it.</p>

              <div className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Your name">
                    <Input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" />
                  </Field>
                  <Field label="Phone / WhatsApp or email">
                    <Input value={form.contact} onChange={(e) => set("contact", e.target.value)} placeholder="How we can reach you" />
                  </Field>
                </div>
                <Field label="Topic">
                  <Select value={form.topic} onChange={(e) => set("topic", e.target.value)}>
                    {["General Support", "Post an Advertisement", "Business Promotion", "Report a Problem", "Feedback", "Other"].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </Select>
                </Field>
                <Field label="Message">
                  <Textarea value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="How can we help?" />
                </Field>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#06281A] transition-transform hover:scale-[1.02]"
                  >
                    <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                    Send via WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={openEmail}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-uae-green-gradient px-6 py-3.5 text-sm font-bold text-white shadow-glowGreen transition-shadow hover:shadow-lift"
                  >
                    <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                    Send via Email
                  </button>
                </div>
                <p className="text-xs leading-relaxed text-ink/45">
                  Choose exactly one channel. This opens your app with the message pre-filled — nothing is sent until you press send.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}