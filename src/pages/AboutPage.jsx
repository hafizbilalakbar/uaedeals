import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Play,
  Pause,
  Shield,
  Folder,
  Users,
  Globe,
  Package,
  Calendar,
  MapPin,
  ShoppingCart,
  Tag,
  Megaphone,
  Building2,
  MessageCircle,
  ChevronRight,
  CheckCircle2,
  Star,
  Zap,
  Search,
} from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Image from "../components/ui/Image";
import { data } from "../lib/data";
import { AnalyticsService } from "../lib/services";
import { usePageMeta } from "../lib/seo";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.21, 0.6, 0.35, 1] } },
};

export default function AboutPage() {
  usePageMeta({
    title: "About UAE Deals | UAE Community & Marketplace Network",
    description:
      "UAE Deals connects UAE buyers and sellers through organized emirate-based communities. Learn how we make buying and selling simpler across all seven emirates.",
  });

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "about" });
  }, []);

  const site = data.getSite();
  const emirates = data.getEmirates().filter((e) => e.visible !== false);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleVideo = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setPlaying(true);
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      {/* ── A. HERO ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-dark2 to-ink" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(ellipse_800px_500px_at_30%_20%,rgba(0,115,47,0.18),transparent_70%)]" />
          <div className="absolute top-0 right-0 h-full w-full bg-[radial-gradient(ellipse_600px_400px_at_80%_80%,rgba(206,17,38,0.12),transparent_70%)]" />
        </div>
        <div className="shell relative py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-green-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-red-600" aria-hidden="true" />
                  About UAE Deals
                </span>
                <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[56px] lg:leading-[1.1]">
                  Buy. Sell. Connect.
                  <br />
                  <span className="text-brand-green-400">Across the UAE.</span>
                </h1>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
                  {site.shortStatement} We connect people through organized,
                  emirate-specific communities — making it easier to buy, sell,
                  and discover opportunities where you live.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button to="/emirates" variant="outlineDark" size="lg">
                    Explore Communities
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button to="/advertising" variant="outlineDark" size="lg">
                    Start Selling
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="hidden lg:block">
              <div className="relative rounded-3xl overflow-hidden shadow-premium-lg border border-white/10">
                <video
                  ref={videoRef}
                  src="/videos/uae-about-video.mp4"
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  poster="/emirates-images/dubai.webp"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                <button
                  type="button"
                  onClick={toggleVideo}
                  className="absolute bottom-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm text-white transition-all duration-300 hover:bg-white/25 hover:scale-110"
                  aria-label={playing ? "Pause video" : "Play video"}
                >
                  {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── B. WHY UAE DEALS ─────────────────────────────────────── */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="shell max-w-7xl">
          <SectionHeading
            eyebrow="Why UAE Deals"
            title="Why UAE Deals?"
            description="The most organized community network in the UAE."
          />
          <motion.div
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
          >
            {[
              { icon: Shield, title: "UAE-Focused Community", text: "Communities organized specifically for each Emirate — local reach, local buyers, local sellers.", accent: "from-brand-green-600 to-brand-green-800" },
              { icon: Folder, title: "Organized Categories", text: "Professionally organized categories make it easy to find products, services, jobs, property and opportunities.", accent: "from-brand-green-500 to-brand-green-700" },
              { icon: Users, title: "Direct Buyer/Seller Connection", text: "Connect buyers and sellers directly through the platform's supported communication flow.", accent: "from-brand-green-600 to-brand-green-800" },
              { icon: Globe, title: "Admin-Managed Communities", text: "Communities are organized and managed to provide a more trustworthy marketplace experience.", accent: "from-brand-green-500 to-brand-green-700" },
              { icon: Package, title: "Simple Advertising", text: "Businesses and sellers can promote products and services to relevant local audiences.", accent: "from-brand-green-600 to-brand-green-800" },
              { icon: Calendar, title: "Local Reach", text: "Connect with buyers and sellers across Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah.", accent: "from-brand-green-500 to-brand-green-700" },
            ].map((item) => (
              <motion.div key={item.title} variants={fadeUp}>
                <div className="group h-full rounded-3xl border border-ink/8 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-glowGreen transition-transform duration-300 group-hover:scale-110`}>
                    <item.icon className="h-5.5 w-5.5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/55">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── C. HOW IT WORKS ──────────────────────────────────────── */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="shell max-w-5xl">
          <SectionHeading
            eyebrow="How It Works"
            title="How UAE Deals Works"
            description="A simple path from discovery to connection."
          />
          <motion.div
            className="mt-12 space-y-4"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
          >
            {[
              { step: "1", icon: MapPin, title: "Choose Your Emirate", text: "Find your local UAE community network." },
              { step: "2", icon: Folder, title: "Choose a Category", text: "Explore Cars, Mobiles, Electronics, Property, Furniture, Jobs, Services and other available categories." },
              { step: "3", icon: Users, title: "Join a Community", text: "Choose the community that matches what you want to buy or sell." },
              { step: "4", icon: Search, title: "Post or Discover Products", text: "Sellers can promote products and buyers can discover relevant offers." },
              { step: "5", icon: MessageCircle, title: "Connect Directly", text: "Connect with the relevant seller or buyer through the available communication method." },
            ].map((item, idx) => (
              <motion.div key={item.step} variants={fadeUp}>
                <div className="flex items-start gap-5 rounded-2xl border border-ink/8 bg-white p-5 shadow-soft transition-all duration-300 hover:shadow-lift sm:p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-green-50 text-brand-green-700 font-display text-lg font-extrabold">
                    {item.step}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-base font-extrabold text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm text-ink/55 leading-relaxed">{item.text}</p>
                  </div>
                  <item.icon className="hidden sm:block h-6 w-6 text-brand-green-600/30 shrink-0 mt-1" aria-hidden="true" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── D. BUYING & SELLING ──────────────────────────────────── */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="shell max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Sell */}
            <Reveal>
              <div className="h-full rounded-3xl border border-brand-green-700/15 bg-gradient-to-br from-brand-green-50/80 to-white p-7 sm:p-8 transition-all duration-300 hover:shadow-lift">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-uae-green-gradient text-white shadow-glowGreen">
                  <Tag className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink">Sell Smarter</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  Reach relevant local communities. Promote your products to
                  interested buyers. Advertise by Emirate and category. Build
                  visibility across the UAE's most organized marketplace.
                </p>
                <ul className="mt-4 space-y-2">
                  {[
                    "Target specific Emirate and category",
                    "Reach active community members",
                    "Flexible advertising packages",
                    "Admin-reviewed for trust",
                  ].map((t) => (
                    <li key={t} className="flex items-center gap-2 text-sm text-ink/65">
                      <CheckCircle2 className="h-4 w-4 text-brand-green-600 shrink-0" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Button to="/advertising" variant="primary" size="sm">
                    Start Selling
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </Reveal>

            {/* Buy */}
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl border border-brand-red-600/15 bg-gradient-to-br from-brand-red-50/60 to-white p-7 sm:p-8 transition-all duration-300 hover:shadow-lift">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-uae-red-gradient text-white shadow-glowRed">
                  <ShoppingCart className="h-5.5 w-5.5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink">Buy Easier</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  Select your Emirate. Browse categories. Discover relevant
                  communities. Find products. Connect with sellers — all in one
                  organized platform.
                </p>
                <ul className="mt-4 space-y-2">
                  {[
                    "Browse by Emirate and category",
                    "Find verified communities",
                    "Discover relevant products",
                    "Connect directly with sellers",
                  ].map((t) => (
                    <li key={t} className="flex items-center gap-2 text-sm text-ink/65">
                      <CheckCircle2 className="h-4 w-4 text-brand-red-600 shrink-0" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Button to="/emirates" variant="outline" size="sm">
                    Explore Deals
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── E. UAE NETWORK ───────────────────────────────────────── */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Our Network"
            title="Our UAE Community Network"
            description="Seven emirates. One organized marketplace."
          />
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {emirates.map((e, idx) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.21, 0.6, 0.35, 1] }}
              >
                <Link
                  to={`/emirates/${e.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-ink/8 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift hover:border-brand-green-700/25"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={e.image}
                      srcSet={e.srcSet}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      alt={e.name}
                      ratio="aspect-[16/10]"
                      imgClassName="transition-transform duration-500 group-hover:scale-110"
                      className="h-full w-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                      <h3 className="font-display text-sm sm:text-base font-extrabold text-white">{e.name}</h3>
                      <p className="text-[11px] sm:text-xs text-white/65 line-clamp-1">{e.tagline}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button to="/emirates" variant="outline" size="sm">
              View All Emirates
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* ── F. FINAL CTA ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-green-600 to-brand-green-800 text-white py-20 sm:py-24">
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-0 left-0 h-full w-full bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.04)_10px,rgba(255,255,255,0.04)_20px)]" />
        </div>
        <div className="shell relative max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight mb-4">
            Ready to Buy, Sell or Grow Your Reach?
          </h2>
          <p className="text-white/90 max-w-xl mx-auto mb-8 text-lg leading-relaxed">
            Explore your local UAE community and discover a simpler way to
            connect with buyers and sellers.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button to="/emirates" variant="outlineDark" size="lg">
              Explore UAE Communities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/advertising" variant="outlineDark" size="lg">
              Start Selling
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
