import React, { useEffect } from "react";
import PageHero from "../components/ui/PageHero";
import Breadcrumb from "../components/ui/Breadcrumb";
import EmirateCard from "../components/EmirateCard";
import SectionHeading from "../components/ui/SectionHeading";
import EmptyState from "../components/ui/EmptyState";
import { MapPinned } from "lucide-react";
import { data } from "../lib/data";
import { EmiratesService, AnalyticsService } from "../lib/services";
import { usePageMeta } from "../lib/seo";

export default function EmiratesPage() {
  usePageMeta({
    title: "Explore UAE by Emirate | UAE Deals",
    description: "Explore the UAE by emirate — Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain. Each emirate has its own communities.",
  });

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "emirates" });
  }, []);

  const emirates = data.getEmirates().filter((e) => e.visible !== false);

  return (
    <>
      <PageHero
        eyebrow="Explore UAE by Emirate"
        title="Seven emirates. One opportunity network."
        description="Pick your emirate to explore its communities — every emirate built on the same organized structure."
      />

      <section className="bg-cream py-20 sm:py-24">
        <div className="shell">
          <Breadcrumb items={[{ label: "Explore UAE", to: "/emirates" }]} className="mb-8" />

          {emirates.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {emirates.map((e, i) => (
                <EmirateCard key={e.id} emirate={e} communityCount={EmiratesService.communityCount(e.id)} index={i} />
              ))}
            </div>
          ) : (
            <EmptyState icon={MapPinned} title="No emirates available" description="Emirates are managed by the admin in the Network Builder." />
          )}

          <div className="mt-16">
            <SectionHeading
              eyebrow="How it works"
              title="One hierarchy, seven emirates"
              description="Emirate → Category → Subcategory → Community. Filter any directory by emirate, category or community type — search and jump straight to what you need."
            />
          </div>
        </div>
      </section>
    </>
  );
}