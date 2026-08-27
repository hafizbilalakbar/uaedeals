import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const related = [
  { label: "Terms of Use", to: "/terms" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Refund Policy", to: "/refund-policy" },
  { label: "Disclaimer", to: "/disclaimer" },
  { label: "Community Guidelines", to: "/community-guidelines" },
];

export default function PolicyPageLayout({ title, updated = "Current", intro, sections = [] }) {
  return (
    <div className="bg-cream py-14 sm:py-16">
      <div className="shell">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/50 transition-colors hover:text-brand-green-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_260px]">
          <article className="min-w-0">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h1>
            <p className="mt-2 text-[13px] font-semibold uppercase tracking-wider text-ink/40">
              Last updated: {updated}
            </p>
            {intro && <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink/65">{intro}</p>}

            <div className="mt-8 space-y-6">
              {sections.map((s, i) => (
                <section key={i} className="rounded-3xl border border-ink/8 bg-white p-6 shadow-soft sm:p-7">
                  {s.heading && <h2 className="font-display text-lg font-extrabold tracking-tight text-ink">{s.heading}</h2>}
                  {s.body && <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.body}</p>}
                  {s.points && (
                    <ul className="mt-3 space-y-2">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/65">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green-700" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.note && <p className="mt-3 rounded-xl bg-brand-red-50 px-4 py-3 text-[13px] leading-relaxed text-ink/60">{s.note}</p>}
                </section>
              ))}
            </div>
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-ink/8 bg-white p-5 shadow-soft">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/40">Legal & Policies</h2>
              <nav className="mt-3 space-y-1">
                {related.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="block rounded-xl px-3 py-2 text-sm font-semibold text-ink/70 transition-colors hover:bg-brand-green-50 hover:text-brand-green-800"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}