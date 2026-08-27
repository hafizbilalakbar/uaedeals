import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import WhatsAppGroupCard from "./WhatsAppGroupCard";
import { cn } from "../lib/utils";

const FeaturedCommunities = ({
  emirate,
  categoryCommunities,
  activeCat,
  activeSub,
  onCatFilter,
}) => {
  let filtered = categoryCommunities;
  if (!activeCat) {
    filtered = categoryCommunities.filter((g) => g.emirate !== "uae");
  }
  const featured = filtered.slice(0, 4);

  if (featured.length === 0) return null;

  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <AnimatePresence mode="popLayout">
        {featured.map((g, i) => (
          <motion.div
            key={g.id}
            layout
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.21, 0.6, 0.35, 1] }}
          >
            <WhatsAppGroupCard group={g} index={i} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default FeaturedCommunities;