import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Users } from "lucide-react";
import Image from "./ui/Image";

/**
 * Premium emirate card — real UAE imagery, emirate name, positioning,
 * honest community count and a clear link to the emirate page.
 */
export default function EmirateCard({ emirate, communityCount = 0, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.35), ease: [0.21, 0.6, 0.35, 1] }}
    >
      <Link
        to={`/emirates/${emirate.slug}`}
        className="group relative block overflow-hidden rounded-3xl border border-white/[0.08] bg-ink shadow-soft transition-all duration-400 ease-out-expo hover:-translate-y-1.5 hover:border-white/20 hover:shadow-premium-lg"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={emirate.image}
            srcSet={emirate.srcSet}
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            alt={emirate.name}
            ratio="aspect-[4/3]"
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-110"
            className="h-full w-full"
            eager={index === 0}
            fetchPriority={index === 0 ? "high" : "auto"}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/50 to-ink/10 transition-opacity duration-500 group-hover:via-ink/40" />
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur transition-all duration-300 group-hover:bg-white/25 group-hover:shadow-[0_0_16px_-4px_rgba(255,255,255,0.3)]">
            <MapPin className="h-3 w-3" aria-hidden="true" />
            {emirate.name}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-display text-2xl font-extrabold tracking-tight text-white transition-colors duration-200 group-hover:text-brand-green-300">
            {emirate.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-white/70">
            {emirate.tagline}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white/80 backdrop-blur transition-colors duration-200 group-hover:bg-white/15">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {communityCount} community{communityCount === 1 ? "" : "ies"}
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink transition-all duration-350 ease-out-expo group-hover:bg-brand-green-600 group-hover:text-white group-hover:shadow-glowGreen">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
