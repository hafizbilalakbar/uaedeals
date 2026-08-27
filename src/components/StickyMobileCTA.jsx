import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import { Megaphone } from "lucide-react";

const HIDE_ON = new Set(["/submit-ad", "/admin", "/real-estate/advertise"]);

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (HIDE_ON.has(pathname) || pathname.startsWith("/admin")) {
      setVisible(false);
      return;
    }
    const onScroll = () => {
      const footer = document.querySelector("footer");
      const footerTop = footer?.getBoundingClientRect().top ?? Infinity;
      const pastHero = window.scrollY > 480;
      const nearFooter = footerTop < window.innerHeight + 80;
      setVisible(pastHero && !nearFooter);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 p-3 lg:hidden"
          initial={{ y: 90 }}
          animate={{ y: 0 }}
          exit={{ y: 90 }}
          transition={{ duration: 0.3, ease: [0.21, 0.6, 0.35, 1] }}
        >
          <div className="mx-auto flex max-w-md gap-2.5 rounded-2xl border border-ink/8 bg-white/95 p-2.5 shadow-lift backdrop-blur">
            <Link
              to="/groups"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-uae-green-gradient px-3 py-3 text-sm font-bold text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Explore Groups
            </Link>
            <Link
              to="/advertising"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-brand-red-600/25 bg-brand-red-50 px-3 py-3 text-sm font-bold text-brand-red-700"
            >
              <Megaphone className="h-4 w-4" aria-hidden="true" />
              Post Your Ad
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}