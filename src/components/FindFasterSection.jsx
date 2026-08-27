import React from "react";
import SectionHeading from "./ui/SectionHeading";
import SiteSearch from "./SiteSearch";
import { data } from "../lib/data";

/**
 * "Find What You Need Faster" — site-wide search with live suggestions.
 */
export default function FindFasterSection() {
  const site = data.getSite();

  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="shell">
        <SectionHeading
          eyebrow="Search"
          title={site.findFasterHeading}
          description={site.findFasterSub}
        />
        <div className="mx-auto mt-8 max-w-2xl">
          <SiteSearch placeholder="Try 'Dubai Jobs', 'Furniture', 'Sharjah', 'IT', a business..." />
        </div>
      </div>
    </section>
  );
}