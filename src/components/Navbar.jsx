import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Megaphone } from "lucide-react";
import Logo from "./ui/Logo";
import Button from "./ui/Button";
import { site } from "../config/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "border-b border-ink/8 bg-white/85 backdrop-blur-xl shadow-soft"
            : "bg-transparent"
        }`}
      >
        <div className="shell flex h-[68px] items-center justify-between gap-4">
          <a href="#home" aria-label="UAE Deals home" className="shrink-0">
            <Logo variant={scrolled ? "light" : "dark"} />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {site.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button href="#post-ad" variant="primary" size="sm">
              <Megaphone className="h-4 w-4" aria-hidden="true" />
              Post Your Ad
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/10 bg-white/80 text-ink lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            <div className="mx-3 mt-2 rounded-3xl border border-ink/8 bg-white p-3 shadow-lift">
              <nav className="flex flex-col" aria-label="Mobile">
                {site.navigation.map((item, i) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl px-4 py-3 text-[15px] font-semibold text-ink/80 transition-colors hover:bg-brand-green-50 hover:text-brand-green-800"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-2 border-t border-ink/8 p-3">
                <Button
                  href="#post-ad"
                  variant="primary"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  <Megaphone className="h-4 w-4" aria-hidden="true" />
                  Post Your Ad
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}