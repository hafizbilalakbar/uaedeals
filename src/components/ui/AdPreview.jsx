import React, { useState } from "react";
import { MapPin, Banknote, Tag, BadgePercent, Flame, MessageCircle, ShieldCheck, User } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { cn } from "../../lib/utils";

/**
 * WhatsApp-inspired live ad preview (NOT an official WhatsApp or Meta template).
 * Renders the advertisement exactly as it will be formatted for the admin and
 * the communities — image gallery, price/offer, key details, description,
 * seller contact and CTA. Empty fields are omitted automatically.
 */
export default function AdPreview({ formData = {}, images = [], vertical = "general", sellerTypeLabel = "" }) {
  const [activeImage, setActiveImage] = useState(0);
  const f = formData || {};
  const gallery = images && images.length ? images : [];
  const currency = f.currency || "AED";
  const hasPrice = Boolean(f.price);
  const hasDiscount = Boolean(f.oldPrice && Number(f.oldPrice) > Number(f.price));

  const detailRows = [];
  const push = (label, value) => {
    if (value != null && String(value).trim()) detailRows.push([label, String(value).trim()]);
  };
  if (vertical === "real-estate" && f.listingType) push("Listing type", f.listingType);
  if (f.category) push("Category", f.category);
  if (f.condition) push("Condition", f.condition);
  if (f.bedrooms) push("Bedrooms", f.bedrooms);
  if (f.bathrooms) push("Bathrooms", f.bathrooms);
  if (f.area) push("Area", `${f.area} sq ft`);
  if (f.furnished) push("Furnishing", f.furnished);
  if (f.make && f.model) push("Make / Model", `${f.make} ${f.model}`.trim());
  else if (f.make) push("Make", f.make);
  else if (f.model) push("Model", f.model);
  if (f.year) push("Year", f.year);
  if (f.mileage) push("Mileage", `${f.mileage} km`);
  if (f.storage) push("Storage", f.storage);
  if (f.brand) push("Brand", f.brand);
  if (f.size) push("Size", f.size);
  if (f.employmentType) push("Employment type", f.employmentType);
  if (f.salary) push("Salary", f.salary);
  if (f.availability) push("Availability", f.availability);

  const features = Array.isArray(f.features) ? f.features : f.features ? String(f.features).split("\n").map((s) => s.trim()).filter(Boolean) : [];

  return (
    <div className="overflow-hidden rounded-[28px] border border-ink/8 bg-[#0B141A] shadow-lift">
      {/* Chat header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#202C33] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-uae-green-gradient text-white">
            <WhatsAppIcon className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="text-sm font-bold text-white">UAE Deals</p>
            <p className="text-[11px] text-white/60">WhatsApp-inspired ad preview</p>
          </div>
        </div>
        <span className="rounded-full bg-brand-green-700/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-green-200">
          Ad Preview
        </span>
      </div>

      {/* Body */}
      <div className="space-y-3 px-4 py-4">
        {/* Image gallery */}
        {gallery.length > 0 ? (
          <div className="overflow-hidden rounded-2xl">
            <img
              src={gallery[activeImage]?.dataUrl || gallery[0]}
              alt={f.title ? `Photo of ${f.title}` : "Ad image"}
              className="aspect-[16/10] w-full object-cover"
            />
            {gallery.length > 1 && (
              <div className="mt-2 flex gap-2">
                {gallery.map((img, i) => (
                  <button
                    key={img.id || i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    aria-label={`Show photo ${i + 1}`}
                    className={cn(
                      "relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                      activeImage === i ? "border-brand-green-400" : "border-white/10 opacity-70 hover:opacity-100"
                    )}
                  >
                    <img src={img.dataUrl || img} alt="" className="h-full w-full object-cover" />
                    {i === 0 && <span className="absolute left-1 top-1 rounded bg-black/60 px-1 text-[9px] font-bold text-white">PRIMARY</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex aspect-[16/7] items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/5">
            <p className="text-xs font-semibold text-white/40">Photos appear here as you add them</p>
          </div>
        )}

        {/* Badge + title */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-uae-red-gradient px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            <Flame className="h-3 w-3" aria-hidden="true" />
            Premium UAE Deal
          </span>
          {sellerTypeLabel && (
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white/70">
              {sellerTypeLabel}
            </span>
          )}
        </div>
        <h3 className="font-display text-xl font-extrabold leading-tight text-white">
          {f.title || "Your ad title appears here"}
        </h3>

        {/* Price row */}
        {hasPrice ? (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="font-display text-2xl font-extrabold text-brand-green-300">
              {currency} {f.price}
            </p>
            {hasDiscount && (
              <>
                <span className="text-sm font-semibold text-white/40 line-through">
                  {currency} {f.oldPrice}
                </span>
                <span className="rounded-full bg-brand-green-400/15 px-2 py-0.5 text-[11px] font-bold text-brand-green-200">
                  {Math.round((1 - Number(f.price) / Number(f.oldPrice)) * 100)}% off
                </span>
              </>
            )}
          </div>
        ) : (
          <p className="text-sm font-semibold text-white/40">Price appears here once added</p>
        )}

        {f.offer && (
          <p className="flex items-center gap-1.5 text-sm font-bold text-amber-300">
            <BadgePercent className="h-4 w-4" aria-hidden="true" /> {f.offer}
          </p>
        )}

        {/* Key details */}
        {detailRows.length > 0 && (
          <div className="grid gap-1.5 rounded-2xl bg-white/[0.06] p-3">
            {detailRows.map(([label, value]) => (
              <p key={label} className="text-[13px] text-white/80">
                <span className="font-bold text-white/60">{label}:</span> {value}
              </p>
            ))}
          </div>
        )}

        {(f.location || f.condition) && (
          <div className="flex flex-wrap gap-2">
            {f.location && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white/85">
                <MapPin className="h-3.5 w-3.5 text-brand-green-300" aria-hidden="true" /> {f.location}
              </span>
            )}
            {f.condition && (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white/85">
                <Tag className="h-3.5 w-3.5 text-brand-green-300" aria-hidden="true" /> {f.condition}
              </span>
            )}
          </div>
        )}

        {f.description && <p className="whitespace-pre-line text-sm leading-relaxed text-white/85">{f.description}</p>}

        {/* Features */}
        {features.length > 0 && (
          <div className="rounded-2xl bg-white/[0.06] p-3">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-green-200">
              ✨ Key features
            </p>
            <ul className="mt-2 space-y-1">
              {features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2 text-[13px] text-white/85">
                  <span className="mt-0.5 text-brand-green-300">•</span> {feat}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Seller contact */}
        {(f.contactName || f.contactPhone || f.contactEmail) && (
          <div className="rounded-2xl bg-brand-green-700/15 p-3">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-green-200">
              <User className="h-3.5 w-3.5" aria-hidden="true" /> Seller contact
            </p>
            <div className="mt-2 space-y-1 text-[13px] text-white/85">
              {f.contactName && <p>{f.contactName}</p>}
              {f.contactPhone && <p className="font-semibold text-white">{f.contactPhone}</p>}
              {f.contactEmail && <p>{f.contactEmail}</p>}
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-brand-green-200">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" /> {f.cta || "Interested? Contact the seller directly"}
            </p>
          </div>
        )}
      </div>

      {/* Footer disclaimer */}
      <div className="border-t border-white/10 bg-[#202C33] px-4 py-3">
        <p className="flex items-start gap-2 text-[11px] leading-relaxed text-white/50">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green-300" aria-hidden="true" />
          WhatsApp-inspired ad preview prepared by UAE Deals. Not an official WhatsApp or Meta template.
          Buyers contact sellers directly; UAE Deals is not a transaction middleman.
        </p>
      </div>
    </div>
  );
}