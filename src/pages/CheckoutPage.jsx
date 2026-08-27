import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Check, Copy, ImagePlus, Landmark, Wallet, Bitcoin, Info,
  ShieldCheck, Trash2, Clock, CreditCard, AlertTriangle,
} from "lucide-react";
import PageHero from "../components/ui/PageHero";
import { Field, Input, Textarea } from "../components/ui/Field";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import { useToast } from "../components/ui/Toast";
import { data } from "../lib/data";
import { PaymentService, AnalyticsService } from "../lib/services";
import { usePageMeta } from "../lib/seo";
import { fileToDataUrl, copyText, cn } from "../lib/utils";

const methodIcons = { bank: Landmark, sadapay: Wallet, crypto: Bitcoin };

export default function CheckoutPage() {
  usePageMeta({
    title: "Checkout | UAE Deals",
    description:
      "Select a low-cost UAE Deals promotion package, choose a payment method, and upload your payment proof for manual verification.",
  });
  const toast = useToast();
  const [params] = useSearchParams();
  const pkgId = params.get("package") || "";
  const verticalParam = params.get("vertical") || (pkgId.startsWith("re-") ? "real-estate" : "general");

  const pkg = useMemo(() => {
    if (verticalParam === "real-estate") return data.getRealEstatePackage(pkgId);
    return data.getPackage(pkgId);
  }, [pkgId, verticalParam]);

  const methods = PaymentService.methods();
  const payConfig = PaymentService.config();
  const [method, setMethod] = useState(null);
  const [form, setForm] = useState({
    amount: pkg ? `$${pkg.price}` : "",
    reference: "",
    payerName: "",
    payerPhone: "",
    payerEmail: "",
    notes: "",
  });
  const [proof, setProof] = useState([]);
  const [agree, setAgree] = useState(false);
  const [purchase, setPurchase] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "checkout", packageId: pkgId });
    if (pkg) AnalyticsService.track("package_select", { packageId: pkgId, price: pkg.price, page: "checkout" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!pkg) {
    return (
      <>
        <PageHero eyebrow="Checkout" title="Package Not Found" description="The package you selected could not be found." />
        <section className="bg-cream py-20">
          <div className="shell">
            <EmptyState
              icon={AlertTriangle}
              title="We couldn't find that package"
              description="It may have been deactivated. Choose an available package from the pricing page."
              action={<Button to="/advertising" variant="primary">Browse Packages</Button>}
            />
          </div>
        </section>
      </>
    );
  }

  const cfg = payConfig[method];
  const configured = method ? Boolean(cfg && cfg.configured && (cfg.accountNumber || cfg.walletAddress)) : false;

  const copyFields = async (items) => {
    const text = items.map((i) => `${i.label}: ${i.value}`).join("\n");
    const ok = await copyText(text);
    toast[ok ? "success" : "error"](ok ? "Details copied to clipboard." : "Could not copy automatically.");
  };

  const onProof = async (files) => {
    const list = [...files].filter((f) => /^image\/(jpeg|png|webp)$/.test(f.type));
    const next = [...proof];
    for (const f of list.slice(0, Math.max(0, 2 - next.length))) {
      try {
        next.push({ id: `proof-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name: f.name, dataUrl: await fileToDataUrl(f) });
      } catch {
        toast.error(`Could not read "${f.name}".`);
      }
    }
    setProof(next);
    if (fileRef.current) fileRef.current.value = "";
  };

  const submit = () => {
    if (!method) return toast.error("Choose a payment method.");
    if (!proof.length) return toast.error("Upload at least one payment proof image.");
    if (!form.reference.trim()) return toast.error("Add your transaction or reference ID.");
    if (!form.payerName.trim()) return toast.error("Add your name so the admin can match the payment.");
    if (!form.payerPhone.trim()) return toast.error("Add your phone/WhatsApp for verification contact.");
    if (!agree) return toast.error("Please confirm that you understand manual verification.");
    setSubmitting(true);
    const created = PaymentService.create({
      packageId: pkg.id,
      packageName: pkg.name,
      price: pkg.price,
      currency: pkg.currency || "USD",
      vertical: verticalParam,
      method,
      amount: pkg.price,
      reference: form.reference.trim(),
      payerName: form.payerName.trim(),
      payerPhone: form.payerPhone.trim(),
      payerEmail: form.payerEmail.trim(),
      proof: proof.map((p) => p.dataUrl),
      notes: form.notes.trim(),
      posts: pkg.posts,
    });
    AnalyticsService.track("payment_attempt", { packageId: pkg.id, method });
    setPurchase(created);
    setSubmitting(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <PageHero
        eyebrow="Checkout"
        title="Complete Your Package Purchase"
        description="Review your order, follow the payment instructions, upload your proof, and submit for manual verification."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="shell">
          {purchase ? (
            <div className="mx-auto max-w-2xl">
              <div className="rounded-[32px] border border-brand-green-700/25 bg-white p-8 text-center shadow-lift">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-uae-green-gradient text-white shadow-glowGreen">
                  <Check className="h-8 w-8" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-ink">
                  Payment Received — Awaiting Verification
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/60">
                  Your payment reference is{" "}
                  <span className="rounded-lg bg-ink/5 px-2 py-0.5 font-mono font-bold text-brand-green-800">{purchase.refId}</span>.
                  The admin will verify your payment proof manually.
                </p>

                <dl className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-3 text-left">
                  <div className="rounded-2xl bg-cream/60 p-4">
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-ink/40">Package</dt>
                    <dd className="mt-1 text-sm font-bold text-ink">{purchase.packageName}</dd>
                  </div>
                  <div className="rounded-2xl bg-cream/60 p-4">
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-ink/40">Amount</dt>
                    <dd className="mt-1 text-sm font-bold text-ink">{purchase.currency} {purchase.price}</dd>
                  </div>
                  <div className="rounded-2xl bg-cream/60 p-4">
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-ink/40">Payment method</dt>
                    <dd className="mt-1 text-sm font-bold text-ink">{methods.find((m) => m.id === purchase.method)?.label || purchase.method}</dd>
                  </div>
                  <div className="rounded-2xl bg-cream/60 p-4">
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-ink/40">Status</dt>
                    <dd className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Pending verification
                    </dd>
                  </div>
                </dl>

                <div className="mx-auto mt-6 max-w-md rounded-2xl border border-ink/8 bg-cream/50 p-5 text-left">
                  <p className="flex items-center gap-2 text-sm font-bold text-ink">
                    <Info className="h-4 w-4 text-brand-green-700" aria-hidden="true" /> What happens next
                  </p>
                  <ol className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-ink/65">
                    <li>1. The admin reviews your payment proof (usually within 24 hours on business days).</li>
                    <li>2. Once verified, your package becomes active and you can submit your ads.</li>
                    <li>3. Keep your reference handy — mention it when following up.</li>
                  </ol>
                  <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-ink/45">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green-700" aria-hidden="true" />
                    Verification is manual. Your package is not active until the admin approves it.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Button to="/my-packages" variant="primary">View My Packages & Orders</Button>
                  <Button to="/advertising" variant="outline">Browse More Packages</Button>
                  <Link
                    to={verticalParam === "real-estate" ? "/submit-ad?vertical=real-estate" : "/submit-ad?vertical=general"}
                    className="cursor-pointer rounded-full border border-ink/10 px-5 py-2.5 text-sm font-bold text-ink hover:bg-ink/5"
                  >
                    Submit Ad Now
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-8">
              <div className="rounded-[28px] border border-ink/8 bg-white p-6 shadow-soft sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/40">Your order</p>
                    <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-ink">{pkg.name}</h2>
                    <p className="mt-1 text-sm text-ink/55">{pkg.bestFor}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-3xl font-extrabold text-ink">{pkg.currency} {pkg.price}</p>
                    <p className="text-xs font-semibold text-ink/45">{pkg.unit}</p>
                  </div>
                </div>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[13px] text-ink/70">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-700" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[28px] border border-ink/8 bg-white p-6 shadow-soft sm:p-8">
                <h3 className="font-display text-lg font-extrabold text-ink">1. Choose a payment method</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {methods.map((m) => {
                    const Icon = methodIcons[m.id];
                    const active = method === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMethod(m.id)}
                        aria-pressed={active}
                        className={cn(
                          "flex cursor-pointer flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all",
                          active
                            ? "border-brand-green-700/40 bg-brand-green-50/60 ring-2 ring-brand-green-700/10"
                            : "border-ink/8 bg-white hover:border-brand-green-700/25"
                        )}
                      >
                        <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", active ? "bg-uae-green-gradient text-white" : "bg-ink/5 text-ink/60")}>
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-bold text-ink">{m.label}</span>
                        <span className="text-xs leading-relaxed text-ink/55">{m.description}</span>
                      </button>
                    );
                  })}
                </div>

                {method && (
                  <div className="mt-6">
                    <h4 className="flex items-center gap-2 text-sm font-bold text-ink">
                      <CreditCard className="h-4 w-4 text-brand-green-700" aria-hidden="true" />
                      Payment instructions
                    </h4>
                    <PaymentInstructions method={method} cfg={cfg} configured={configured} placeholder={payConfig.placeholder} copyFields={copyFields} />
                    <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink/45">
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green-700" aria-hidden="true" />
                      {methods.find((m) => m.id === method)?.note}
                    </p>
                  </div>
                )}
              </div>

              <div className="rounded-[28px] border border-ink/8 bg-white p-6 shadow-soft sm:p-8">
                <h3 className="font-display text-lg font-extrabold text-ink">2. Payment proof & your details</h3>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="hidden"
                  onChange={(e) => onProof(e.target.files)}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="mt-4 flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-ink/15 bg-cream/50 px-6 py-8 text-center transition-all hover:border-brand-green-700/40 hover:bg-brand-green-50/40"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-uae-green-gradient text-white">
                    <ImagePlus className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold text-ink">Upload payment proof</span>
                  <span className="text-xs text-ink/50">Screenshot or photo of the transfer · JPG/PNG/WebP · up to 2 images</span>
                </button>

                {proof.length > 0 && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {proof.map((p, i) => (
                      <div key={p.id} className="relative overflow-hidden rounded-2xl border border-ink/8">
                        <img src={p.dataUrl} alt={`Payment proof ${i + 1}`} className="aspect-[4/3] w-full object-cover" />
                        <button
                          type="button"
                          onClick={() => setProof((arr) => arr.filter((_, x) => x !== i))}
                          aria-label="Remove proof"
                          className="absolute right-2 top-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-brand-red-600 text-white"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field label="Transaction / reference ID" hint="From your bank, SadaPay or crypto transaction">
                    <Input value={form.reference} onChange={(e) => setForm({ ...form, reference: e.target.value })} placeholder="e.g. TRX-482913" />
                  </Field>
                  <Field label="Amount paid">
                    <Input value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} disabled />
                  </Field>
                  <Field label="Your name">
                    <Input value={form.payerName} onChange={(e) => setForm({ ...form, payerName: e.target.value })} placeholder="Full name" />
                  </Field>
                  <Field label="Phone / WhatsApp">
                    <Input value={form.payerPhone} onChange={(e) => setForm({ ...form, payerPhone: e.target.value })} placeholder="+971 5X XXX XXXX" />
                  </Field>
                  <Field label="Email (optional)">
                    <Input type="email" value={form.payerEmail} onChange={(e) => setForm({ ...form, payerEmail: e.target.value })} placeholder="you@example.com" />
                  </Field>
                  <Field label="Notes for the admin (optional)">
                    <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} placeholder="Anything the admin should know to match this payment" />
                  </Field>
                </div>

                <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-ink/8 bg-cream/50 p-4">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-brand-green-700"
                  />
                  <span className="text-[13px] leading-relaxed text-ink/65">
                    I confirm I have made the payment of{" "}
                    <span className="font-bold text-ink">{pkg.currency} {pkg.price}</span> to the provided details and that
                    verification is manual. My package will only become active after the admin approves the payment.
                  </span>
                </label>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <Link to="/advertising" className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-ink/50 hover:text-brand-green-800">
                    ← Back to packages
                  </Link>
                  <Button onClick={submit} variant="primary" size="lg" className={submitting ? "opacity-60" : ""}>
                    {submitting ? "Submitting…" : "Submit Payment for Verification"}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function PaymentInstructions({ method, cfg, configured, placeholder, copyFields }) {
  if (!configured) {
    return (
      <div className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <p className="flex items-center gap-2 text-sm font-bold text-amber-800">
          <Info className="h-4 w-4" aria-hidden="true" />
          Payment instructions are being finalized
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-amber-800/80">{placeholder}</p>
        <Button to="/contact" variant="outline" className="mt-4">Contact Admin</Button>
      </div>
    );
  }

  const rows =
    method === "bank"
      ? [
          ["Bank", cfg.bankName],
          ["Account holder", cfg.accountHolder],
          ["Account number", cfg.accountNumber],
          ["IBAN", cfg.iban],
          ["SWIFT", cfg.swift],
        ]
      : method === "sadapay"
        ? [
            ["SadaPay account holder", cfg.accountHolder],
            ["SadaPay number", cfg.accountNumber],
          ]
        : [];

  return (
    <div className="mt-3 rounded-2xl border border-ink/8 bg-cream/50 p-5">
      {method === "crypto" ? (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2 text-sm">
            <span className="rounded-full bg-white px-3 py-1.5 font-bold text-ink">Coin: {cfg.coin}</span>
            <span className="rounded-full bg-white px-3 py-1.5 font-bold text-ink">Network: {cfg.network}</span>
          </div>
          <p className="text-xs text-ink/50">
            Send only on the {cfg.network} network to the configured wallet. Wrong-network transfers may be lost.
          </p>
          {cfg.qrCode ? (
            <img src={cfg.qrCode} alt={`${cfg.coin} wallet QR code`} className="h-40 w-40 rounded-2xl border border-ink/10 bg-white object-contain p-2" />
          ) : (
            <div className="flex h-40 w-40 items-center justify-center rounded-2xl border border-dashed border-ink/15 bg-white text-center">
              <p className="px-3 text-[11px] font-semibold text-ink/40">QR code not configured yet</p>
            </div>
          )}
          <div className="rounded-xl bg-white px-3 py-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink/40">Wallet address</p>
            <p className="break-all font-mono text-[13px] font-bold text-ink">{cfg.walletAddress}</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-2 text-sm sm:grid-cols-2">
          {rows
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div key={k} className="rounded-xl bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink/40">{k}</p>
                <p className="font-mono text-sm font-bold text-ink">{v}</p>
              </div>
            ))}
        </div>
      )}

      {cfg.instructions && <p className="mt-3 text-[13px] leading-relaxed text-ink/60">{cfg.instructions}</p>}

      <button
        type="button"
        onClick={() =>
          copyFields(
            [
              ...(method === "bank" ? rows : []),
              ...(method === "sadapay" ? rows : []),
              ...(method === "crypto" ? [[`${cfg.coin} wallet`, cfg.walletAddress]] : []),
            ].filter(Boolean)
          )
        }
        className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-bold text-ink hover:border-brand-green-700/30"
      >
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        Copy payment details
      </button>
    </div>
  );
}