import React, { Suspense, useState, useEffect } from "react";
import { Navigate, NavLink, Outlet, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard, Users, Tags, Building2, Package, Inbox, CreditCard,
  Send, FileText, ShieldAlert, Settings, LogOut, Menu, X, ExternalLink, Lock,
  Globe, Store, ClipboardList, Briefcase, LifeBuoy,
} from "lucide-react";
import { AuthService } from "../lib/services";
import { usePageMeta } from "../lib/seo";
import { cn } from "../lib/utils";

const nav = [
  { to: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/admin/emirates", label: "Emirates", icon: Globe },
  { to: "/admin/groups", label: "Groups", icon: Users },
  { to: "/admin/requests", label: "Requests", icon: ClipboardList },
  { to: "/admin/support", label: "Support", icon: LifeBuoy },
  { to: "/admin/companies", label: "Companies", icon: Briefcase },
  { to: "/admin/categories", label: "Categories", icon: Tags },
  { to: "/admin/real-estate", label: "Real Estate", icon: Building2 },
  { to: "/admin/packages", label: "Ad Packages", icon: Package },
  { to: "/admin/submissions", label: "Ad Submissions", icon: Inbox },
  { to: "/admin/payments", label: "Payments", icon: CreditCard },
  { to: "/admin/destinations", label: "Destinations", icon: Send },
  { to: "/admin/content", label: "Content", icon: FileText },
  { to: "/admin/safety", label: "Safety & Rules", icon: ShieldAlert },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout() {
  usePageMeta({ title: "Admin | UAE Deals", noindex: true });

  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const authed = AuthService.isAuthed();
  const isLogin = pathname === "/admin" || pathname === "/admin/login";

  useEffect(() => { setOpen(false); }, [pathname]);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Close the drawer on Escape for accessibility.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!authed && !isLogin) return <Navigate to="/admin/login" replace />;
  if (authed && isLogin) return <Navigate to="/admin/dashboard" replace />;

  const logout = () => {
    AuthService.logout();
    window.location.hash = "";
    window.location.href = "/admin/login";
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-4 py-4 sm:px-5 sm:py-5">
        <Link to="/" className="flex items-center gap-2" aria-label="Back to site">
          <img
            src="/brand/logo/uae-deals-header-logo.svg?v=2"
            alt="UAE Deals"
            width={2048}
            height={682}
            className="h-12 w-auto max-w-[150px] sm:h-[3.25rem] sm:max-w-[200px]"
            style={{ imageRendering: "-webkit-optimize-contrast" }}
            loading="eager"
          />
        </Link>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="cursor-pointer rounded-full p-1.5 text-ink/50 hover:bg-ink/5 lg:hidden"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2.5 pb-4 sm:px-3" aria-label="Admin">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors sm:gap-3 sm:rounded-2xl sm:px-3.5 sm:py-2.5 sm:text-sm",
                isActive ? "bg-uae-green-gradient text-white shadow-glowGreen" : "text-ink/65 hover:bg-ink/5 hover:text-ink"
              )
            }
          >
            <item.icon className="h-4 w-4" aria-hidden="true" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-0.5 border-t border-ink/8 px-2.5 py-3 sm:space-y-1 sm:px-3 sm:py-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-ink/65 transition-colors hover:bg-ink/5 hover:text-ink sm:rounded-2xl sm:px-3.5 sm:py-2.5 sm:text-sm"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          Public Site
        </Link>
        <button
          type="button"
          onClick={logout}
          className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-brand-red-700 transition-colors hover:bg-brand-red-50 sm:rounded-2xl sm:px-3.5 sm:py-2.5 sm:text-sm"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-56 border-r border-ink/8 bg-white lg:block xl:w-64">{sidebar}</aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-ink/8 bg-white/90 px-3 py-2.5 backdrop-blur-sm sm:px-4 sm:py-3 lg:hidden">
        <Link to="/" aria-label="Back to site">
          <img
            src="/brand/logo/uae-deals-header-logo.svg?v=2"
            alt="UAE Deals"
            width={2048}
            height={682}
            className="h-12 w-auto max-w-full sm:h-[3.25rem] sm:max-w-[200px]"
            style={{ imageRendering: "-webkit-optimize-contrast" }}
            loading="eager"
          />
        </Link>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-ink/5 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-ink/50 sm:px-2.5 sm:text-[10px]">
            <Lock className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" /> Admin
          </span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="cursor-pointer rounded-lg border border-ink/10 p-1.5 text-ink sm:rounded-full"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile drawer — smooth slide-in from the left with overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              className="absolute inset-y-0 left-0 w-64 bg-white shadow-lift sm:w-72"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 32 }}
              role="dialog"
              aria-modal="true"
              aria-label="Admin navigation"
            >
              {sidebar}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-h-screen px-3 py-4 sm:px-5 sm:py-6 lg:ml-56 lg:px-8 lg:py-8 xl:ml-64 xl:px-10 xl:py-10">
        <div className="mb-4 flex items-center gap-1.5 text-[10px] font-semibold text-ink/40 sm:mb-5 sm:text-xs">
          <Lock className="h-3 w-3" aria-hidden="true" />
          Admin area — not indexed, not linked from the public site.
        </div>
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-16 sm:py-20">
              <div className="h-7 w-7 animate-spin rounded-full border-4 border-brand-green-700/20 border-t-brand-green-700 sm:h-8 sm:w-8" />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
