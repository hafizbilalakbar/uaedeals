import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MessageCircle, Send, MapPin, Users, ArrowLeft } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Breadcrumb from "../components/ui/Breadcrumb";
import { Field, Input, Select, Textarea } from "../components/ui/Field";
import Button from "../components/ui/Button";
import { useToast } from "../components/ui/Toast";
import { data } from "../lib/data";
import { WhatsAppService, EmailService, AnalyticsService, RequestsService } from "../lib/services";
import { usePageMeta } from "../lib/seo";

export default function RequestCommunityPage() {
  usePageMeta({
    title: "Request a Community | UAE Deals",
    description: "Request a new WhatsApp community for your emirate and category — UAE Deals admin will review your request.",
  });

  const toast = useToast();
  const emirates = data.getEmirates().filter((e) => e.visible !== false);
  const categories = data.getCategories();

  const [form, setForm] = useState({
    name: "",
    contact: "",
    emirate: "",
    category: "",
    description: "",
  });

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "request-community" });
  }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const buildMessage = () =>
    [
      "UAE DEALS — New Community Request",
      "",
      `Name: ${form.name || "—"}`,
      `Contact: ${form.contact || "—"}`,
      `Emirate: ${form.emirate || "—"}`,
      `Category: ${form.category || "—"}`,
      "",
      "Community Details:",
      form.description || "—",
    ].join("\n");

  const openWhatsApp = () => {
    const dest = data.getDestinations();
    const url = WhatsAppService.build(dest.whatsapp, buildMessage());
    window.open(url, "_blank", "noopener,noreferrer");
    RequestsService.create({
      type: "community",
      form: { ...form, channel: "whatsapp" },
    });
    AnalyticsService.track("whatsapp_cta_click", { context: "request-community" });
    toast.success("WhatsApp opened with your community request pre-filled.");
  };

  const openEmail = () => {
    const dest = data.getDestinations();
    const url = EmailService.mailto(dest.email, "New Community Request — UAE Deals", buildMessage());
    window.open(url, "_blank", "noopener,noreferrer");
    RequestsService.create({
      type: "community",
      form: { ...form, channel: "email" },
    });
    AnalyticsService.track("contact_click", { context: "request-community" });
    toast.success("Your email app opened with the request ready.");
  };

  return (
    <>
      <PageHero
        eyebrow="Request a Community"
        title="Request a New Community"
        description="Tell us what community you need — we'll review your request and set it up for your emirate."
      />

      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <Breadcrumb
            items={[{ label: "Explore UAE", to: "/emirates" }, { label: "Request a Community" }]}
            className="mb-8"
          />

          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                How It Works
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">
                Fill in the form and tell us what community you need. The admin will review your request and set it up.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  { icon: MapPin, title: "Pick Your Emirate", text: "Choose the emirate where you need the community." },
                  { icon: Users, title: "Choose a Category", text: "Select the category that best fits your needs." },
                  { icon: Send, title: "Describe What You Need", text: "Tell us about the community you want to see." },
                  { icon: MessageCircle, title: "We'll Set It Up", text: "The admin reviews and creates the community." },
                ].map((o) => (
                  <div key={o.title} className="flex items-start gap-4 rounded-2xl border border-ink/8 bg-white p-4 shadow-soft">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-green-50 text-brand-green-600">
                      <o.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[15px] font-bold text-ink">{o.title}</h3>
                      <p className="text-[13px] text-ink/55">{o.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-ink/8 bg-white p-6 shadow-soft sm:p-8">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">
                Request a Community
              </h2>
              <p className="mt-1 text-sm text-ink/55">
                Fill in the details below and choose how to send your request.
              </p>

              <div className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Your name">
                    <Input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" />
                  </Field>
                  <Field label="Phone / WhatsApp or email">
                    <Input value={form.contact} onChange={(e) => set("contact", e.target.value)} placeholder="How we can reach you" />
                  </Field>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Emirate">
                    <Select value={form.emirate} onChange={(e) => set("emirate", e.target.value)}>
                      <option value="">Select emirate</option>
                      {emirates.map((e) => (
                        <option key={e.id} value={e.name}>{e.name}</option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="Category">
                    <Select value={form.category} onChange={(e) => set("category", e.target.value)}>
                      <option value="">Select category</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </Select>
                  </Field>
                </div>
                <Field label="Tell us about the community you need">
                  <Textarea
                    value={form.description}
                    onChange={(e) => set("description", e.target.value)}
                    placeholder="What community do you need? Who would join? What would it be used for?"
                  />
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
                    <Send className="h-4.5 w-4.5" aria-hidden="true" />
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
