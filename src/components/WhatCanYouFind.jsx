import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { data } from "../lib/data";
import icon from "../lib/icons";

/**
 * "What Can You Find on UAE Deals?" — capability cards linking to each pillar.
 */
export default function WhatCanYouFind() {
  const site = data.getSite();

  return (
    <section className="bg-surface py-16 sm:py-20">
      {/* Subtle texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(0,115,47,0.02),transparent)]" />
      <div className="shell relative">
        <SectionHeading
          eyebrow="The Network"
          title={site.whatCanYouFindHeading}
          description={site.whatCanYouFindSub}
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.whatCanYouFind.map((item, i) => {
            const Icon = icon(item.icon);
            return (
              <div
                key={item.title}
                className="anim-scale-in"
                style={{ animationDelay: `${Math.min(i * 0.07, 0.4)}s` }}
              >
                <Link
                  to={item.to}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white p-6 shadow-soft transition-all duration-350 ease-out-expo hover:-translate-y-1.5 hover:border-brand-green-700/30 hover:shadow-premium-lg"
                >
                  {/* Hover glow */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-green-600/0 to-brand-green-600/0 opacity-0 transition-opacity duration-500 group-hover:opacity-[0.03]" />
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-green-700/10 text-brand-green-800 transition-all duration-300 group-hover:bg-brand-green-700 group-hover:text-white group-hover:shadow-glowGreen">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="relative mt-4 font-display text-lg font-extrabold tracking-tight text-ink transition-colors duration-200 group-hover:text-brand-green-800">{item.title}</h3>
                  <p className="relative mt-2 flex-1 text-sm leading-relaxed text-ink/60">{item.text}</p>
                  <span className="relative mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-green-800">
                    Explore
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
