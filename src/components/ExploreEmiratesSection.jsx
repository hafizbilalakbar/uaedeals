import React from "react";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import EmirateCard from "./EmirateCard";
import Button from "./ui/Button";
import { data } from "../lib/data";
import { EmiratesService } from "../lib/services";

export default function ExploreEmiratesSection() {
  const site = data.getSite();
  const emirates = data.getEmirates().filter((e) => e.visible !== false);

  return (
    <section className="relative overflow-hidden bg-uae-dark-gradient py-16 text-white sm:py-20">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-green-700/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand-red-600/15 blur-[120px]" />
      <div className="shell relative">
        <SectionHeading
          dark
          eyebrow={site.exploreEmirates.eyebrow}
          title={site.exploreEmirates.title}
          description={site.exploreEmirates.sub}
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {emirates.map((e, i) => (
            <EmirateCard key={e.id} emirate={e} communityCount={EmiratesService.communityCount(e.id)} index={i} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button to={site.exploreEmirates.to} variant="light">
            {site.exploreEmirates.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}