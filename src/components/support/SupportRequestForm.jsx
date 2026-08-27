import React, { useRef, useState } from "react";
import { Send, CheckCircle2, Paperclip, X, RotateCcw, FolderOpen } from "lucide-react";
import { motion } from "framer-motion";
import { Field, Input, Select, Textarea } from "../ui/Field";
import Button from "../ui/Button";
import { useToast } from "../ui/Toast";
import { SupportService, SUPPORT_PROBLEM_TYPES, SUPPORT_EMIRATES, SUPPORT_CATEGORIES } from "../../lib/services";
import { data } from "../../lib/data";
import { fileToDataUrl } from "../../lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Category-specific field config. Every category reuses the same single
// form — only the visible fields change.
const CATEGORY_CONFIG = {
  "report-problem": {
    label: "Report a Problem",
    subject: "Problem / Bug report",
    extra: ["problemType", "emirate"],
  },
  "account-help": {
    label: "Account / Community Help",
    subject: "Account or community help",
    extra: ["problemType"],
  },
  "report-ad": {
    label: "Report an Advertisement",
    subject: "Advertisement report",
    extra: ["problemType", "emirate", "relatedCategory"],
  },
  "business-advertising": {
    label: "Business / Advertising",
    subject: "Business or advertising enquiry",
    extra: ["businessName", "emirate"],
  },
  general: {
    label: "General Support",
    subject: "General support request",
    extra: [],
  },
};

function readFileAsDataUrl(file) {
  // Images are downscaled to keep localStorage usage low; other files are
  // stored as-is. Both return a data: URL safe for the local data layer.
  if (file.type && file.type.startsWith("image/")) {
    return fileToDataUrl(file, { maxW: 1400, quality: 0.82 });
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

export default function SupportRequestForm({ category, onReset }) {
  const toast = useToast();
  const fileRef = useRef(null);
  const submittedRef = useRef(false);

  const config = CATEGORY_CONFIG[category] || CATEGORY_CONFIG.general;
  const categoryLabel = SUPPORT_CATEGORIES.find((c) => c.id === category)?.label || category;

  const [form, setForm] = useState({
    name: "",
    email: "",
    whatsapp: "",
    subject: "",
    problemType: "Website Bug",
    emirate: "",
    businessName: "",
    relatedCategory: "",
    description: "",
  });
  const [attachment, setAttachment] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);

  const categories = data.getCategories();

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim() || form.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!form.email.trim()) errs.email = "Email is required so we can reply to you.";
    else if (!EMAIL_RE.test(form.email.trim())) errs.email = "Please enter a valid email address.";
    if (!form.subject.trim()) errs.subject = "A short subject helps us route your request.";
    if (!form.description.trim()) errs.description = "Please describe your request or issue.";
    else if (form.description.trim().length < 10) errs.description = "Please give us a little more detail (at least 10 characters).";
    if (form.extra?.includes("businessName") && !form.businessName.trim()) errs.businessName = "Please enter the business or company name.";
    return errs;
  };

  const handleFile = async (files) => {
    const file = files && files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Attachment must be under 5 MB.");
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setAttachment({ name: file.name, type: file.type, size: file.size, dataUrl });
      if (errors.attachment) setErrors((e) => ({ ...e, attachment: undefined }));
    } catch {
      toast.error("Could not read that file.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || submittedRef.current) return;
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    try {
      const ticket = SupportService.create({
        category,
        name: form.name.trim(),
        email: form.email.trim(),
        whatsapp: form.whatsapp.trim(),
        subject: form.subject.trim(),
        problemType: form.problemType,
        emirate: form.emirate,
        businessName: form.businessName.trim(),
        relatedCategory: form.relatedCategory,
        description: form.description.trim(),
        attachments: attachment ? [attachment] : [],
      });
      submittedRef.current = true;
      setSuccess(ticket);
      toast.success("Your support request has been submitted.");
    } catch {
      toast.error("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  const reset = () => {
    submittedRef.current = false;
    setSuccess(null);
    setSubmitting(false);
    setErrors({});
    setAttachment(null);
    setForm({
      name: "",
      email: "",
      whatsapp: "",
      subject: "",
      problemType: "Website Bug",
      emirate: "",
      businessName: "",
      relatedCategory: "",
      description: "",
    });
    onReset?.();
  };

  if (success) {
    return (
      <motion.div
        key="success"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.21, 0.6, 0.35, 1] }}
        className="rounded-[28px] border border-brand-green-700/20 bg-gradient-to-b from-brand-green-50/80 to-white p-8 text-center shadow-soft sm:p-10"
      >
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-uae-green-gradient text-white shadow-glowGreen">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-ink">
          Request Submitted Successfully
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/60">
          Thank you. Your request has been received by the UAE Deals admin team and is now visible in our Support Requests area.
        </p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-green-700/20 bg-brand-green-50 px-4 py-2">
          <span className="text-xs font-bold text-ink/50">Reference:</span>
          <span className="font-display text-sm font-extrabold text-brand-green-800">
            {success.refId}
          </span>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button to="/" variant="primary" size="sm">
            Back to Home
          </Button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/10 bg-white px-5 py-2.5 text-sm font-bold text-ink shadow-soft transition-all hover:border-brand-green-700/25 hover:shadow-lift"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Submit Another Request
          </button>
        </div>
      </motion.div>
    );
  }

  const showProblemType = config.extra.includes("problemType");
  const showEmirate = config.extra.includes("emirate");
  const showRelatedCategory = config.extra.includes("relatedCategory");
  const showBusinessName = config.extra.includes("businessName");

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.21, 0.6, 0.35, 1] }}
      className="rounded-[28px] border border-ink/8 bg-white p-6 shadow-soft sm:p-8"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">
              Submit Your Request
            </h2>
            <span className="rounded-full bg-brand-green-700/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-green-800">
              {categoryLabel}
            </span>
          </div>
          <p className="mt-1 text-sm text-ink/55">
            This single form adapts to your selected category — only the relevant fields are shown.
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-ink/10 bg-cream px-3.5 py-1.5 text-xs font-bold text-ink/60 transition-colors hover:border-ink/20 hover:text-ink"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Change
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name" htmlFor={`${category}-name`} error={errors.name}>
            <Input
              id={`${category}-name`}
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Your name"
              invalid={!!errors.name}
              autoComplete="name"
            />
          </Field>
          <Field label="Email" htmlFor={`${category}-email`} error={errors.email}>
            <Input
              id={`${category}-email`}
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="you@example.com"
              invalid={!!errors.email}
              autoComplete="email"
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="WhatsApp / Contact Number" htmlFor={`${category}-whatsapp`} hint="Optional">
            <Input
              id={`${category}-whatsapp`}
              value={form.whatsapp}
              onChange={(e) => set("whatsapp", e.target.value)}
              placeholder="+971 …"
              autoComplete="tel"
            />
          </Field>
          <Field label="Subject" htmlFor={`${category}-subject`} hint={config.subject} error={errors.subject}>
            <Input
              id={`${category}-subject`}
              value={form.subject}
              onChange={(e) => set("subject", e.target.value)}
              placeholder="Short summary of your request"
              invalid={!!errors.subject}
            />
          </Field>
        </div>

        {showProblemType && (
          <Field label="Problem Type" htmlFor={`${category}-problemType`}>
            <Select id={`${category}-problemType`} value={form.problemType} onChange={(e) => set("problemType", e.target.value)}>
              {SUPPORT_PROBLEM_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </Select>
          </Field>
        )}

        {showBusinessName && (
          <Field label="Business / Company Name" htmlFor={`${category}-businessName`} error={errors.businessName}>
            <Input
              id={`${category}-businessName`}
              value={form.businessName}
              onChange={(e) => set("businessName", e.target.value)}
              placeholder="Your business or company name"
              invalid={!!errors.businessName}
            />
          </Field>
        )}

        {showEmirate && (
          <Field label="Related Emirate" htmlFor={`${category}-emirate`}>
            <Select id={`${category}-emirate`} value={form.emirate} onChange={(e) => set("emirate", e.target.value)}>
              <option value="">Select emirate</option>
              {SUPPORT_EMIRATES.map((em) => (
                <option key={em} value={em}>{em}</option>
              ))}
            </Select>
          </Field>
        )}

        {showRelatedCategory && (
          <Field label="Related Category" htmlFor={`${category}-relatedCategory`} hint="Optional">
            <Select id={`${category}-relatedCategory`} value={form.relatedCategory} onChange={(e) => set("relatedCategory", e.target.value)}>
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </Select>
          </Field>
        )}

        <Field label="Description" htmlFor={`${category}-description`} error={errors.description}>
          <Textarea
            id={`${category}-description`}
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="Describe your request or issue clearly…"
            invalid={!!errors.description}
          />
        </Field>

        {/* Optional attachment */}
        <Field label="Attachment" htmlFor={`${category}-attachment`} hint="Optional — supporting file, screenshot or image (max 5 MB)">
          <input
            ref={fileRef}
            type="file"
            accept="image/*,.pdf,.doc,.docx,.txt"
            className="hidden"
            onChange={(e) => handleFile(e.target.files)}
          />
          {!attachment ? (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-ink/15 bg-cream/50 px-4 py-3.5 text-sm font-bold text-ink/60 transition-all hover:border-brand-green-700/40 hover:bg-brand-green-50/40 hover:text-brand-green-800 sm:justify-start"
            >
              <Paperclip className="h-4 w-4" aria-hidden="true" />
              Attach a file
            </button>
          ) : (
            <div className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-cream/40 p-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-uae-green-gradient text-white">
                <FolderOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-ink">{attachment.name}</p>
                <p className="text-xs text-ink/50">{Math.ceil(attachment.size / 1024)} KB</p>
              </div>
              <button
                type="button"
                onClick={() => { setAttachment(null); if (fileRef.current) fileRef.current.value = ""; }}
                aria-label="Remove attachment"
                className="shrink-0 cursor-pointer rounded-full p-1.5 text-ink/40 transition-colors hover:bg-brand-red-50 hover:text-brand-red-600"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </Field>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-uae-green-gradient px-6 py-3.5 text-sm font-bold text-white shadow-glowGreen transition-all duration-300 hover:shadow-lift hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {submitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Submitting…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Request
            </>
          )}
        </button>

        {errors.name || errors.email || errors.subject || errors.description ? (
          <p className="text-xs font-semibold text-brand-red-600">
            Please fix the highlighted fields above before submitting.
          </p>
        ) : null}
      </form>
    </motion.div>
  );
}
