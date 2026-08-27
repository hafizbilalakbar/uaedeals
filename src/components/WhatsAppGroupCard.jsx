import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Clock, MapPin } from "lucide-react";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import Image from "./ui/Image";
import CommunityTypeBadge from "./CommunityTypeBadge";
import { AnalyticsService } from "../lib/services";
import { emirates as emirateConfig } from "../config/emirates";

const emirateName = (id) => emirateConfig.find((e) => e.id === id)?.name || (id === "uae" ? "Across the UAE" : id || "UAE");

/**
 * Premium WhatsApp group card (grid layout).
 */
export default function WhatsAppGroupCard({ group, index = 0 }) {
  const joinHref = group.whatsappUrl;
  const hasLink = Boolean(joinHref);
  const isActive = group.status === "active";

  const onJoin = () => {
    AnalyticsService.track("group_click", { groupId: group.id, name: group.name, category: group.category });
    AnalyticsService.track("whatsapp_cta_click", { groupId: group.id, name: group.name });
  };

  return (
    <motion.article
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-soft transition-all duration-350 ease-out-expo hover:-translate-y-1.5 hover:border-brand-green-700/30 hover:shadow-premium-lg"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.4), ease: [0.21, 0.6, 0.35, 1] }}
    >
      {/* Hover shine gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-green-600/0 via-transparent to-brand-red-600/0 opacity-0 transition-opacity duration-500 group-hover:opacity-[0.03]" />

      <div className="relative p-6">
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <span className="block h-[76px] w-[76px] overflow-hidden rounded-full ring-1 ring-ink/8 transition-all duration-400 group-hover:ring-brand-green-500/40 group-hover:shadow-glowGreen">
              <Image
                src={group.image}
                alt={group.name}
                ratio="aspect-square"
                imgClassName="rounded-full transition-transform duration-500 ease-out group-hover:scale-110"
                className="h-full w-full rounded-full"
              />
            </span>
            <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#25D366] text-white transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_12px_-2px_rgba(37,211,102,0.6)]">
              <WhatsAppIcon className="h-3.5 w-3.5" />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-extrabold tracking-tight text-ink transition-colors duration-200 group-hover:text-brand-green-800">
                {group.name}
              </h3>
              <CommunityTypeBadge type={group.communityType} />
              {isActive && (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-green-700/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-green-800">
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  Active
                </span>
              )}
            </div>
            <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-ink/40">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {emirateName(group.emirate)}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/60 line-clamp-2">{group.description}</p>
          </div>
        </div>
      </div>

      <div className="mt-auto border-t border-ink/6 p-4">
        {hasLink ? (
          <a
            href={joinHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onJoin}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366]/12 px-4 py-2.5 text-sm font-bold text-[#0B6B3B] transition-all duration-300 ease-out-expo group-hover:bg-[#25D366] group-hover:text-[#06281A] group-hover:shadow-[0_8px_28px_-10px_rgba(37,211,102,0.55)]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Join on WhatsApp
          </a>
        ) : (
          <span
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink/10 bg-ink/[0.03] px-4 py-2.5 text-sm font-semibold text-ink/40"
            title="The official group link will be available soon. Contact the admin to join."
          >
            <Clock className="h-4 w-4" aria-hidden="true" />
            Link coming soon
          </span>
        )}
      </div>
    </motion.article>
  );
}
