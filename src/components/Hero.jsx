import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ShieldCheck, Users, MessageCircle, ChevronRight, MapPin, Home } from "lucide-react";
import UAEFlag from "./ui/UAEFlag";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import Image from "./ui/Image";

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] },
});

const blurIn = (delay) => ({
  initial: { opacity: 0, y: 10, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] },
});

function FloatBubble({ children, className = "", delay = 0, duration = 6 }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, y: 16, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [0, 0.4, 0] }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-uae-dark-gradient pb-14 pt-28 sm:pt-36 lg:pb-20 lg:pt-40"
    >
      {/* Enhanced ambient glows */}
      <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-brand-green-700/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-brand-red-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-green-600/10 blur-[100px]" />

      {/* subtle particles */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        {[
          "left-[12%] top-[22%]",
          "left-[8%] bottom-[30%]",
          "right-[16%] top-[18%]",
          "right-[10%] bottom-[22%]",
          "left-[42%] bottom-[12%]",
          "left-[30%] top-[10%]",
        ].map((pos, i) => (
          <motion.span
            key={i}
            className={`absolute h-1.5 w-1.5 rounded-full ${pos} ${
              i % 2 ? "bg-brand-green-400/60" : "bg-brand-red-400/60"
            }`}
            animate={{ y: [0, -10, 0], opacity: [0.25, 0.7, 0.25] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.7 }}
          />
        ))}
      </div>

      <div className="shell relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* Copy */}
        <div className="max-w-2xl">
          <motion.div {...fadeUp(0.05)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur-sm">
              <span aria-hidden="true">🇦🇪</span>
              UAE-Only Community
            </span>
          </motion.div>

          <motion.h1
            {...blurIn(0.12)}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[60px]"
          >
            UAE Buyers &amp; Sellers,{" "}
            <span className="bg-gradient-to-r from-brand-green-400 via-white to-brand-green-300 bg-clip-text text-transparent">
              Connected on WhatsApp
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-6 text-base leading-relaxed text-white/65 sm:text-lg"
          >
            UAE Deals connects UAE buyers and sellers through category-based
            WhatsApp communities, helping individuals and businesses promote
            products and services to a relevant audience at an affordable
            advertising cost.
          </motion.p>

          <motion.div {...fadeUp(0.28)} className="mt-8 flex flex-wrap items-center gap-3.5">
            <motion.span whileHover={{ scale: 1.025, y: -1 }} whileTap={{ scale: 0.975 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
              <Link
                to="/groups"
                className="inline-flex items-center gap-2.5 rounded-full bg-uae-green-gradient px-7 py-3.5 text-base font-bold text-white shadow-glowGreen transition-shadow duration-300 hover:shadow-lift"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Explore WhatsApp Groups
              </Link>
            </motion.span>
            <motion.span whileHover={{ scale: 1.025, y: -1 }} whileTap={{ scale: 0.975 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
              <Link
                to="/advertising"
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.06] px-6 py-3.5 text-base font-bold text-white backdrop-blur-sm transition-all duration-250 hover:border-white/35 hover:bg-white/10"
              >
                Post Your Ad
              </Link>
            </motion.span>
          </motion.div>

          <motion.div {...fadeUp(0.34)} className="mt-5">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-1 text-sm font-semibold text-white/55 underline-offset-4 transition-colors duration-200 hover:text-white"
            >
              How UAE Deals Works
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div
            {...fadeUp(0.4)}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-[13px] font-semibold text-white/50"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brand-green-400" aria-hidden="true" />
              Moderated
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 text-brand-green-400" aria-hidden="true" />
              Category-Based
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="h-4 w-4 text-brand-green-400" aria-hidden="true" />
              Community-Focused
            </span>
          </motion.div>
        </div>

        {/* Visual composition */}
        <motion.div
          className="relative mx-auto w-full max-w-[520px]"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="pointer-events-none absolute -inset-8 rounded-[40px] bg-gradient-to-br from-brand-green-700/25 via-transparent to-brand-red-600/25 blur-2xl" />

          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink/30 p-2 shadow-premium-lg backdrop-blur">
            <Image
              src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=70"
              alt="Dubai skyline with modern architecture"
              eager
              fetchPriority="high"
              ratio="aspect-[5/4]"
              imgClassName="rounded-[22px]"
              fallbackIcon={MapPin}
            />
            {/* caption chip */}
            <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-ink/60 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-brand-red-500" aria-hidden="true" />
              Dubai · Abu Dhabi · All UAE
            </div>
          </div>

          {/* floating waving UAE flag */}
          <div className="absolute -left-4 -top-8 sm:-left-10 sm:-top-10">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.55 }}
            >
              <div className="rounded-2xl border border-white/12 bg-white/10 p-2.5 shadow-premium backdrop-blur-sm">
                <UAEFlag className="h-16 w-24 sm:h-[72px] sm:w-[108px]" />
              </div>
            </motion.div>
          </div>

          {/* floating WhatsApp-style bubbles */}
          <FloatBubble delay={0.7} duration={7} className="-right-3 top-10 sm:-right-8">
            <div className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/95 px-4 py-3 shadow-premium">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366]/15 text-[#128C4B]">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-bold text-ink">iPhone 14 · 128GB</p>
                <p className="text-xs font-semibold text-brand-green-700">AED 1,450 · Dubai</p>
              </div>
            </div>
          </FloatBubble>

          <FloatBubble delay={0.9} duration={8} className="-left-3 bottom-6 sm:-left-8">
            <div className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/95 px-4 py-3 shadow-premium">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-red-600/10 text-brand-red-600">
                <Home className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="text-[13px] font-bold text-ink">2BR Apartment</p>
                <p className="text-xs font-semibold text-brand-green-700">Dubai Marina · Rent</p>
              </div>
            </div>
          </FloatBubble>

          <FloatBubble delay={1.05} duration={6.5} className="-bottom-5 right-8">
            <div className="flex items-center gap-2 rounded-full border border-white/12 bg-ink/70 px-4 py-2.5 shadow-premium backdrop-blur-sm">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-uae-red-gradient text-white">
                <WhatsAppIcon className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-bold text-white">Connect directly with sellers</span>
            </div>
          </FloatBubble>
        </motion.div>
      </div>
    </section>
  );
}
