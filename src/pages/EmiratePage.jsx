import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Users,
  Search,
  Globe,
  Shield,
  Folder,
  Package,
  BarChart3,
  Calendar,
  MessageCirclePlus,
  ArrowRight,
  ArrowLeft,
  Building2,
  Car,
  Smartphone,
  Laptop,
  Armchair,
  Briefcase,
  Wrench,
  Home,
  ShoppingBag,
  Tag,
  LayoutGrid,
  Star,
  CheckCircle2,
  Clock,
  ExternalLink,
} from "lucide-react";
import Breadcrumb from "../components/ui/Breadcrumb";
import SectionHeading from "../components/ui/SectionHeading";
import Image from "../components/ui/Image";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import AnimatedCounter from "../components/ui/AnimatedCounter";
import WhatsAppGroupCard from "../components/WhatsAppGroupCard";
import NotFoundPage from "./NotFoundPage";
import { data } from "../lib/data";
import { AnalyticsService } from "../lib/services";
import { usePageMeta } from "../lib/seo";

const iconMap = {
  Building2,
  Car,
  Smartphone,
  Laptop,
  Armchair,
  Briefcase,
  Wrench,
  Home,
  ShoppingBag,
  Tag,
  LayoutGrid,
  Star,
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.21, 0.6, 0.35, 1] } },
};

/* ─── Category Detail View (when URL has /category/:slug) ────────────── */
function CategoryDetailView({ emirate, categorySlug }) {
  const cat = data.getCategory(categorySlug);
  const allGroups = data.getVisibleGroups();

  const catCommunities = useMemo(() => {
    if (!cat) return [];
    return allGroups.filter(
      (g) =>
        (g.emirate === emirate.id || g.emirate === "uae") &&
        g.category === cat.filter
    );
  }, [allGroups, cat, emirate]);

  const totalMembers = catCommunities.reduce((s, g) => s + (g.memberCount || 0), 0);

  const IconComp = cat ? iconMap[cat.icon] || LayoutGrid : LayoutGrid;

  if (!cat) {
    return (
      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <EmptyState
            icon={Folder}
            title="Category not found"
            description="This category doesn't exist or has been removed."
            action={<Button to={`/emirates/${emirate.slug}`} variant="outline">Back to {emirate.name}</Button>}
          />
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Category Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <Image
            src={cat.image}
            alt={cat.name}
            ratio="aspect-auto"
            imgClassName="h-full w-full object-cover"
            eager
            fetchPriority="high"
            className="absolute inset-0 h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink/90" />
        </div>
        <div className="shell relative pb-14 pt-12 sm:pb-18 sm:pt-16">
          <Breadcrumb
            dark
            items={[
              { label: "Explore UAE", to: "/emirates" },
              { label: emirate.name, to: `/emirates/${emirate.slug}` },
              { label: cat.name },
            ]}
          />
          <div className="mt-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white/85 backdrop-blur">
              <IconComp className="h-3.5 w-3.5" aria-hidden="true" />
              {cat.name}
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {cat.name} in {emirate.name}
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-white/75">
              {cat.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white/90 backdrop-blur">
                <Users className="h-4 w-4" aria-hidden="true" />
                {catCommunities.length} community{catCommunities.length !== 1 ? "ies" : "y"}
              </span>
              {totalMembers > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white/90 backdrop-blur">
                  <BarChart3 className="h-4 w-4" aria-hidden="true" />
                  {totalMembers.toLocaleString()} members
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Subcategories chips */}
      {cat.subcategories && cat.subcategories.length > 0 && (
        <section className="bg-cream py-6">
          <div className="shell">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full bg-brand-green-700/10 px-4 py-1.5 text-xs font-bold text-brand-green-800">
                All
              </span>
              {cat.subcategories.map((sub) => (
                <span
                  key={sub}
                  className="inline-flex items-center rounded-full border border-ink/10 bg-white px-4 py-1.5 text-xs font-semibold text-ink/60"
                >
                  {sub}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Communities list */}
      <section className="bg-surface py-14 sm:py-18">
        <div className="shell">
          <SectionHeading
            eyebrow="Communities"
            title={`${cat.name} Communities in ${emirate.name}`}
            description={`Join the ${cat.name.toLowerCase()} community — connect with buyers and sellers in ${emirate.name}.`}
          />
          {catCommunities.length > 0 ? (
            <motion.div
              className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
            >
              {catCommunities.map((g, i) => (
                <motion.div key={g.id} variants={fadeUp}>
                  <WhatsAppGroupCard group={g} index={i} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <EmptyState
              icon={Search}
              title="No communities yet"
              description={`No ${cat.name.toLowerCase()} communities have been added for ${emirate.name} yet. Request one and we'll set it up.`}
              action={
                <Button to="/request-community" variant="outline">
                  Request a Community
                </Button>
              }
            />
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-green-600 to-brand-green-800 text-white py-16 sm:py-20">
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-0 left-0 h-full w-full bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.04)_10px,rgba(255,255,255,0.04)_20px)]" />
        </div>
        <div className="shell relative max-w-3xl mx-auto text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight mb-3">
            Need a {cat.name} Community in {emirate.name}?
          </h2>
          <p className="text-white/90 max-w-xl mx-auto mb-6 text-base leading-relaxed">
            Don't see what you're looking for? Request a new community and we'll set it up for you.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button to="/request-community" variant="outlineDark">
              <MessageCirclePlus className="h-4 w-4" aria-hidden="true" />
              Request a Community
            </Button>
            <Button to={`/emirates/${emirate.slug}`} variant="outlineDark">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to {emirate.name}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── Main Emirate Page ─────────────────────────────────────────────── */
const EmirateSections = () => {
  const { emirate: slug, category: categorySlug } = useParams();
  const emirate = data.getEmirate(slug);

  useEffect(() => {
    if (emirate) AnalyticsService.track("emirate_view", { emirate: emirate.slug });
  }, [slug]);

  usePageMeta(
    emirate
      ? {
          title: `${emirate.name} Buy & Sell | UAE Deals`,
          description: `Explore ${emirate.name} on UAE Deals — ${emirate.tagline}. Buy, sell & connect with ${emirate.name}'s local community.`,
        }
      : { title: "Emirate | UAE Deals", description: "" }
  );

  if (!emirate) {
    return <NotFoundPage />;
  }

  // If category slug is present, show category detail view
  if (categorySlug) {
    return <CategoryDetailView emirate={emirate} categorySlug={categorySlug} />;
  }

  const visibleGroups = data.getVisibleGroups();

  const emirateGroups = useMemo(() => {
    if (!emirate) return [];
    return visibleGroups.filter(
      (g) => g.emirate === emirate.id || g.emirate === "uae"
    );
  }, [visibleGroups, emirate]);

  const emirateGroupCount = emirateGroups.length;
  const categoryCount = emirate?.categories?.length || 0;

  const emirateMemberCount = useMemo(() => {
    return emirateGroups.reduce((sum, g) => sum + (g.memberCount || 0), 0);
  }, [emirateGroups]);

  const activeCommunityCount = useMemo(() => {
    return emirateGroups.filter((g) => g.status === "active").length;
  }, [emirateGroups]);

  const categoryData = useMemo(() => {
    if (!emirate) return [];
    return emirate.categories
      .map((catId) => {
        const cat = data.getCategory(catId);
        if (!cat) return null;
        const communities = visibleGroups.filter(
          (g) =>
            (g.emirate === emirate.id || g.emirate === "uae") &&
            g.category === cat.filter
        );
        const members = communities.reduce((s, g) => s + (g.memberCount || 0), 0);
        const IconComp = iconMap[cat.icon] || LayoutGrid;
        return {
          id: cat.id,
          name: cat.name,
          filter: cat.filter,
          description: cat.description,
          icon: IconComp,
          communityCount: communities.length,
          memberCount: members,
          subcategories: cat.subcategories || [],
          communities,
        };
      })
      .filter(Boolean);
  }, [emirate, visibleGroups]);

  return (
    <>
      {/* A. PREMIUM HERO SECTION */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <Image
            src={emirate.image}
            srcSet={emirate.srcSet}
            sizes="100vw"
            alt={emirate.name}
            ratio="aspect-auto"
            imgClassName="h-full w-full object-cover"
            eager
            fetchPriority="high"
            className="absolute inset-0 h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink/90" />
        </div>
        <div className="shell relative pb-14 pt-12 sm:pb-18 sm:pt-16">
          <Breadcrumb
            dark
            items={[
              { label: "Explore UAE", to: "/emirates" },
              { label: emirate.name },
            ]}
          />
          <div className="mt-6 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white/85 backdrop-blur">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Emirate
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              {emirate.name}
            </h1>
            <p className="mt-2 font-display text-lg font-bold text-brand-green-400">
              {emirate.tagline}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
              {emirate.positioning}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white/90 backdrop-blur">
                <Users className="h-4 w-4" aria-hidden="true" />
                {emirate.population} residents (approx.)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white/90 backdrop-blur">
                {emirate.glance}
              </span>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button to="/request-community" variant="outlineDark">
                <MessageCirclePlus className="h-4 w-4" aria-hidden="true" />
                Request a Community
              </Button>
              <Button to="/advertising" variant="outlineDark">
                Post Your Ad
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* B. EMIRATE QUICK STATS — animated */}
      <section className="bg-cream py-14 sm:py-18">
        <div className="shell">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {[
              { icon: Users, value: emirateGroupCount, suffix: "", label: "Active Communities", color: "text-brand-green-600" },
              { icon: Folder, value: categoryCount, suffix: "", label: "Categories", color: "text-brand-green-600" },
              { icon: MapPin, value: emirateMemberCount, suffix: "+", label: "Active Members", color: "text-brand-green-600" },
              { icon: BarChart3, value: activeCommunityCount, suffix: "", label: "Verified Communities", color: "text-brand-green-600" },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.21, 0.6, 0.35, 1] }}
                className="bg-white rounded-2xl p-6 shadow-soft border border-ink/10 hover:border-brand-green-700/30 transition-all duration-300 hover:shadow-lift"
              >
                <div className="h-12 w-12 rounded-xl bg-brand-green-50 flex items-center justify-center mb-4">
                  <stat.icon className="h-6 w-6 text-brand-green-600" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold text-ink">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-ink/55 text-sm">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* C. CATEGORIES → COMMUNITY EXPLORER */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Categories"
            title={`Explore ${emirate.name} by Category`}
            description="Each category has its own communities — browse or join directly."
          />
          <div className="mt-10 space-y-4">
            {categoryData.map((catItem, idx) => (
              <motion.div
                key={catItem.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.06, 0.3), ease: [0.21, 0.6, 0.35, 1] }}
              >
                <div className="rounded-2xl border border-ink/8 bg-white shadow-soft overflow-hidden transition-all duration-300 hover:border-brand-green-700/25 hover:shadow-lift">
                  {/* Category header row */}
                  <Link
                    to={`/emirates/${emirate.slug}/category/${catItem.filter}`}
                    className="flex items-center gap-4 p-5 sm:p-6 transition-colors hover:bg-brand-green-50/30"
                  >
                    <div className="h-14 w-14 shrink-0 rounded-xl bg-brand-green-50 flex items-center justify-center transition-colors group-hover:bg-brand-green-100">
                      <catItem.icon className="h-7 w-7 text-brand-green-600" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-extrabold tracking-tight text-ink">
                        {catItem.name}
                      </h3>
                      <p className="mt-0.5 text-sm text-ink/50 line-clamp-1">
                        {catItem.description}
                      </p>
                    </div>
                    <div className="hidden sm:flex items-center gap-4 shrink-0">
                      <div className="text-right">
                        <p className="text-sm font-bold text-ink">{catItem.communityCount}</p>
                        <p className="text-xs text-ink/45">communities</p>
                      </div>
                      {catItem.memberCount > 0 && (
                        <div className="text-right">
                          <p className="text-sm font-bold text-ink">{catItem.memberCount.toLocaleString()}+</p>
                          <p className="text-xs text-ink/45">members</p>
                        </div>
                      )}
                      <ArrowRight className="h-5 w-5 text-brand-green-600" aria-hidden="true" />
                    </div>
                    <ArrowRight className="h-5 w-5 text-brand-green-600 sm:hidden shrink-0" aria-hidden="true" />
                  </Link>

                  {/* Preview communities (top 2) */}
                  {catItem.communities.length > 0 && (
                    <div className="border-t border-ink/5 px-5 sm:px-6 py-4 bg-ink/[0.015]">
                      <div className="flex flex-wrap gap-2">
                        {catItem.communities.slice(0, 3).map((g) => (
                          <span
                            key={g.id}
                            className="inline-flex items-center gap-1.5 rounded-full border border-ink/8 bg-white px-3 py-1.5 text-xs font-semibold text-ink/60"
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${g.status === "active" ? "bg-brand-green-500" : "bg-ink/20"}`} />
                            {g.name}
                            {g.memberCount > 0 && (
                              <span className="text-ink/40">· {g.memberCount.toLocaleString()}</span>
                            )}
                          </span>
                        ))}
                        {catItem.communities.length > 3 && (
                          <span className="inline-flex items-center rounded-full bg-brand-green-50 px-3 py-1.5 text-xs font-bold text-brand-green-700">
                            +{catItem.communities.length - 3} more
                          </span>
                        )}
                      </div>
                      {catItem.subcategories.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {catItem.subcategories.map((sub) => (
                            <span key={sub} className="rounded-full bg-ink/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-ink/40">
                              {sub}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* D. EMIRATE COMMUNITIES */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Communities"
            title={`Communities in ${emirate.name}`}
            description="The most active WhatsApp groups and communities in this emirate."
          />
          {emirateGroups.length > 0 ? (
            <>
              <motion.div
                className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-40px" }}
              >
                {emirateGroups.slice(0, 8).map((g, i) => (
                  <motion.div key={g.id} variants={fadeUp}>
                    <WhatsAppGroupCard group={g} index={i} />
                  </motion.div>
                ))}
              </motion.div>
              {emirateGroups.length > 8 && (
                <div className="mt-8 text-center">
                  <Button to="/groups" variant="outline">
                    View All {emirateGroups.length} Communities
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              )}
            </>
          ) : (
            <EmptyState
              icon={Search}
              title="No communities yet"
              description="This emirate's community directory is still growing. Check back soon or request a new community."
              action={
                <Button to="/request-community" variant="outline">
                  Request a Community
                </Button>
              }
            />
          )}
        </div>
      </section>

      {/* E. POST YOUR AD CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-green-600 to-brand-green-800 text-white py-20 sm:py-24">
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-0 left-0 h-full w-full bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.04)_10px,rgba(255,255,255,0.04)_20px)]" />
        </div>
        <div className="shell relative max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight mb-4">
            Have Something to Sell?
          </h2>
          <p className="text-white/90 max-w-xl mx-auto mb-8 text-lg leading-relaxed">
            Reach buyers across your emirate through UAE Deals. Your ad will
            appear in the relevant categories and be seen by thousands of active
            community members.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button to="/advertising" variant="outlineDark">
              <MessageCirclePlus className="h-4 w-4" aria-hidden="true" />
              Post Your Ad
            </Button>
            <Button to="/pricing" variant="outlineDark">
              View Advertising Packages
            </Button>
          </div>
        </div>
      </section>

      {/* F. WHY UAE DEALS */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="shell max-w-7xl">
          <SectionHeading
            eyebrow="Why UAE Deals"
            title="Why UAE Deals?"
            description="The most organized community network in the UAE."
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Shield, title: "UAE-Focused Community", text: "Communities organized specifically for each emirate — local reach, local buyers, local sellers." },
              { icon: Folder, title: "Organized Categories", text: "15+ professionally curated categories from Real Estate to Jobs, all with subcategories for easy browsing." },
              { icon: Users, title: "Direct Buyer/Seller Connection", text: "Chat directly with WhatsApp — no middlemen, no fees, just direct connection between buyers and sellers." },
              { icon: Globe, title: "Admin-Managed Communities", text: "All communities verified and moderated by the UAE Deals team for a safe, trustworthy experience." },
              { icon: Package, title: "Simple Advertising", text: "Promote your ads with flexible packages — reach more buyers across your emirate." },
              { icon: Calendar, title: "Local Reach", text: "Connect with buyers and sellers specifically in your emirate — Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, or Fujairah." },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 shadow-soft border border-ink/8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="h-12 w-12 rounded-xl bg-brand-green-50 mx-auto mb-5 flex items-center justify-center">
                  <item.icon className="h-6 w-6 text-brand-green-600" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-lg text-ink mb-3">{item.title}</h3>
                <p className="text-ink/55 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. FAQ */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="shell max-w-2xl mx-auto">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <div className="mt-8 space-y-4">
            {[
              { q: `How do I post an ad in ${emirate.name}?`, a: "Click the Post Your Ad button in the header or go to /submit-ad. Select your emirate and category, fill in your listing details, and submit for review." },
              { q: `How can I join ${emirate.name} communities?`, a: "Browse the communities section on any emirate page, or visit /groups to explore all WhatsApp groups across the UAE." },
              { q: "Can I sell my property through UAE Deals?", a: "Yes! List your property under the Real Estate category in your emirate. Include photos, location, price, and details — approved ads appear in the property directory." },
              { q: "How do I contact a seller?", a: "Each ad displays the seller's WhatsApp number. Click the wa.me link or message directly through WhatsApp — no email required." },
              { q: "Can businesses advertise?", a: "Absolutely! Businesses can upgrade to advertising packages for featured placement, multiple category visibility, and access to premium audiences across their emirate." },
            ].map((item, idx) => (
              <details key={idx} className="group bg-white rounded-2xl border border-ink/8 shadow-soft overflow-hidden">
                <summary className="font-display font-bold text-base text-ink cursor-pointer flex items-center justify-between p-5 sm:p-6 hover:bg-brand-green-50/50 transition-colors">
                  {item.q}
                  <svg className="h-4 w-4 text-ink/40 transition-transform duration-200 group-open:rotate-45 shrink-0 ml-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </summary>
                <p className="px-5 sm:px-6 pb-5 sm:pb-6 text-ink/55 text-sm leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* H. FINAL CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-green-600 to-brand-green-800 text-white py-20 sm:py-24">
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-0 left-0 h-full w-full bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.04)_10px,rgba(255,255,255,0.04)_20px)]" />
        </div>
        <div className="shell relative max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight mb-4">
            Ready to Buy, Sell or Connect in {emirate.name}?
          </h2>
          <p className="text-white/90 max-w-xl mx-auto mb-8 text-lg leading-relaxed">
            Join the most organized marketplace in the UAE. Post your ad, browse
            communities, or connect with local buyers and sellers today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button to="/advertising" variant="outlineDark">
              <MessageCirclePlus className="h-4 w-4" aria-hidden="true" />
              Post Your Ad
            </Button>
            <Button to="/groups" variant="outlineDark">
              Explore Communities
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default function EmiratePage() {
  return <EmirateSections />;
}
