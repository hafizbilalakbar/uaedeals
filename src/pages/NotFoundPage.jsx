import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import Button from "../components/ui/Button";
import { usePageMeta } from "../lib/seo";
import { AnalyticsService } from "../lib/services";

export default function NotFoundPage() {
  usePageMeta({ title: "Page Not Found | UAE Deals", noindex: true });

  useEffect(() => {
    AnalyticsService.track("page_view", { page: "404" });
  }, []);

  return (
    <section className="relative overflow-hidden bg-uae-dark-gradient pb-24 pt-32 text-white sm:pt-40">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-green-700/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand-red-600/15 blur-[120px]" />
      <div className="shell relative text-center">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-white/5 backdrop-blur">
          <Compass className="h-10 w-10 text-brand-green-400" aria-hidden="true" />
        </span>
        <h1 className="mt-8 font-display text-6xl font-extrabold tracking-tight sm:text-7xl">404</h1>
        <p className="mt-3 font-display text-xl font-bold">This page doesn't exist.</p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/60">
          The page may have moved, or the link may be broken. Let's get you back to the community.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button to="/emirates" variant="primary" size="lg">Explore UAE</Button>
          <Button to="/" variant="primary" size="lg" style={{ marginLeft: "1rem" }}>Back to Home</Button>
          <Link
            to="/groups"
            className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-base font-bold text-white backdrop-blur transition-colors hover:border-white/45 hover:bg-white/10"
          >
            Browse Communities
          </Link>
        </div>
      </div>
    </section>
  );
}