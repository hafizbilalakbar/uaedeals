import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import Image from "./ui/Image";
import { data } from "../lib/data";
import { AnalyticsService } from "../lib/services";

/**
 * Circular category medallion card (WhatsApp community).
 * Circular image + WhatsApp badge + bold category name.
 */
function Medallion({ group, active, onSelect, index }) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(group.category)}
      aria-pressed={active}
      aria-label={`${group.name} community${active ? ", selected" : ""}`}
      className="group relative flex w-[42%] shrink-0 snap-start cursor-pointer flex-col items-center pb-2 outline-none sm:w-[30%] md:w-[24%] lg:w-[190px]"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.4) }}
    >
      <span className="relative block">
        <span
          className={`relative block overflow-hidden rounded-full transition-shadow duration-300 ${
            active
              ? "ring-4 ring-brand-green-700/25 shadow-glowGreen"
              : "shadow-soft ring-1 ring-ink/8 group-hover:shadow-lift"
          }`}
        >
          <span className="block h-24 w-24 overflow-hidden rounded-full sm:h-28 sm:w-28 lg:h-[132px] lg:w-[132px]">
            <Image
              src={group.image}
              alt={group.name}
              ratio="aspect-square"
              imgClassName="rounded-full transition-transform duration-500 group-hover:scale-110"
              className="h-full w-full rounded-full"
            />
          </span>
        </span>
        {/* WhatsApp badge */}
        <span
          className={`absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-white shadow-soft transition-transform duration-300 group-hover:scale-110 ${
            active ? "bg-[#25D366]" : "bg-[#128C4B]"
          }`}
        >
          <WhatsAppIcon className="h-4 w-4" />
        </span>
      </span>

      <span className="mt-3 text-center font-display text-sm font-bold text-ink sm:text-[15px]">
        {group.name}
      </span>
      <span
        className={`mt-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
          active
            ? "bg-brand-green-700 text-white"
            : "bg-ink/5 text-ink/50 group-hover:bg-brand-green-50 group-hover:text-brand-green-800"
        }`}
      >
        UAE Community
      </span>
    </motion.button>
  );
}

export default function WhatsAppGroupCarousel({ activeCategory, onSelect }) {
  const trackRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [interactedAt, setInteractedAt] = useState(0);
  const [dragging, setDragging] = useState(false);
  const reduced = useReducedMotion();
  const drag = useRef(null);
  const groups = data.getVisibleGroups();

  const markInteracted = () => setInteractedAt(Date.now());

  const handleSelect = (category) => {
    AnalyticsService.track("category_filter", { category });
    onSelect(category);
  };

  // Slow automatic movement, paused on hover/interaction & reduced motion.
  useEffect(() => {
    if (reduced) return;
    let raf;
    let last = performance.now();
    const step = (now) => {
      const dt = now - last;
      last = now;
      const el = trackRef.current;
      if (el) {
        const paused = hovering || dragging || Date.now() - interactedAt < 3500;
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (!paused && maxScroll > 0) {
          const next = el.scrollLeft + dt * 0.018;
          el.scrollLeft = next >= maxScroll ? 0 : next;
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reduced, hovering, dragging, interactedAt]);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    markInteracted();
    const card = el.querySelector("button");
    const amount = (card?.offsetWidth || 220) * (dir > 0 ? 1 : -1);
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  // Pointer drag-to-scroll (desktop) while keeping native touch scroll.
  const onPointerDown = (e) => {
    if (e.pointerType === "mouse") {
      drag.current = { x: e.clientX, left: trackRef.current.scrollLeft };
      setDragging(true);
      markInteracted();
    }
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    trackRef.current.scrollLeft = drag.current.left - dx;
  };
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* desktop arrows */}
      <div className="absolute -left-2 top-24 z-10 hidden -translate-y-1/2 lg:block xl:-left-10">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Scroll communities left"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/10 bg-white/95 text-ink shadow-soft transition-all hover:border-brand-green-700/40 hover:text-brand-green-800"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      </div>

      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onWheel={markInteracted}
        onTouchStart={markInteracted}
        className={`no-scrollbar mask-fade-x flex snap-x snap-proximity gap-3 overflow-x-auto px-1 py-4 sm:gap-4 ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
        style={{ scrollbarWidth: "none" }}
      >
        {groups.map((g, i) => (
          <Medallion
            key={g.id}
            group={g}
            index={i}
            active={activeCategory === g.category}
            onSelect={handleSelect}
          />
        ))}
      </div>

      <div className="absolute -right-2 top-24 z-10 hidden -translate-y-1/2 lg:block xl:-right-10">
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Scroll communities right"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/10 bg-white/95 text-ink shadow-soft transition-all hover:border-brand-green-700/40 hover:text-brand-green-800"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}