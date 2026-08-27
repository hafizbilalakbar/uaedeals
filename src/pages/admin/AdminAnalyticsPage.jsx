import React, { useMemo } from "react";
import { BarChart3, Trash2, Plug, Info, ArrowRight } from "lucide-react";
import { AdminHeader, Card, Table, Badge } from "./AdminUI";
import { AnalyticsService } from "../../lib/services";
import { useToast } from "../../components/ui/Toast";
import { usePageMeta } from "../../lib/seo";

const EVENT_LABELS = {
  page_view: "Page view",
  category_filter: "Category filter used",
  group_click: "Group card clicked",
  whatsapp_cta_click: "WhatsApp CTA clicked",
  post_ad_start: "Post-ad wizard started",
  post_ad_details_complete: "Ad details completed",
  post_ad_submit: "Ad submitted",
  package_select: "Package selected",
  seller_type_select: "Seller type selected",
  real_estate_filter: "Real estate filter used",
  faq_open: "FAQ opened",
  contact_click: "Contact / email clicked",
  promotion_click: "Promotion clicked",
  offer_click: "Offer banner clicked",
  mega_menu_open: "Mega menu opened",
  mega_emirate_click: "Mega menu emirate clicked",
  site_search_select: "Site search suggestion clicked",
  emirate_view: "Emirate page viewed",
  emirate_category_filter: "Emirate category filter used",
  emirate_subcategory_filter: "Emirate subcategory filter used",
  job_field_select: "Job field selected",
  job_community_click: "Job community clicked",
  employer_request: "Employer access requested",
  business_suggestion: "Business suggested",
  business_contact: "Business contact clicked",
  community_type_filter: "Community type filter used",
  community_emirate_filter: "Community emirate filter used",
};

export default function AdminAnalyticsPage() {
  usePageMeta({ title: "Analytics | UAE Deals Admin", noindex: true });
  const toast = useToast();
  const events = AnalyticsService.getEvents();
  const counts = AnalyticsService.counts();
  const byPage = AnalyticsService.byPage();

  const sortedCounts = useMemo(
    () => Object.entries(counts).sort((a, b) => b[1] - a[1]),
    [counts]
  );
  const sortedPages = useMemo(
    () => Object.entries(byPage).sort((a, b) => b[1] - a[1]),
    [byPage]
  );

  // Emirate & network breakdown — from explicit user selections only (no PII).
  const emirateCounts = useMemo(() => {
    const acc = {};
    events.forEach((e) => {
      const emirate = e.meta?.emirate || e.meta?.emirate_slug;
      if (emirate) acc[emirate] = (acc[emirate] || 0) + 1;
    });
    return Object.entries(acc).sort((a, b) => b[1] - a[1]);
  }, [events]);

  const networkPages = useMemo(
    () => sortedPages.filter(([p]) => /^(\/emirates)/.test(p)),
    [sortedPages]
  );

  const clear = () => {
    AnalyticsService.clear();
    toast.success("Local events cleared.");
  };

  return (
    <>
      <AdminHeader
        title="Analytics"
        description="Honest, click-level analytics. Events measure clicks only — never joins, results or engagement."
        actions={
          events.length > 0 ? (
            <button
              onClick={clear}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-brand-red-600/25 bg-brand-red-50 px-3 py-1.5 text-xs font-bold text-brand-red-700 hover:bg-brand-red-100 sm:rounded-full sm:px-4 sm:py-2 sm:text-sm"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" /> Clear local data
            </button>
          ) : null
        }
      />

      {events.length === 0 ? (
        <Card className="mx-auto max-w-2xl p-6 text-center sm:p-10">
          <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-green-700/10 text-brand-green-800 sm:h-14 sm:w-14">
            <Plug className="h-5 w-5 sm:h-7 sm:w-7" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-xl font-extrabold text-ink">Connect a real analytics provider</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/55">
            This static build tracks clicks locally for the demo dashboard. For production, connect
            a real analytics provider (e.g. GA4, Plausible, or a privacy-friendly service) and send
            the same event names from <code className="rounded bg-ink/5 px-1.5 py-0.5 font-mono text-xs">AnalyticsService.track()</code>.
          </p>
          <p className="mt-4 flex items-start gap-2 rounded-2xl bg-cream/70 p-4 text-left text-xs leading-relaxed text-ink/50">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-700" aria-hidden="true" />
            No fabricated numbers are shown anywhere. Analytics labels clicks as clicks — they are
            never presented as group joins, sales or engagement.
          </p>
        </Card>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="mb-4 font-display text-sm font-extrabold text-ink sm:text-lg">By Event ({events.length})</h2>
              <Table
                head={["Event", "Clicks"]}
                empty="No events."
              >
                {sortedCounts.map(([name, count]) => (
                  <tr key={name}>
                    <td className="px-3 py-2.5 sm:px-4 sm:py-3">
                      <div className="flex items-center gap-2">
                        <BarChart3 className="h-4 w-4 text-brand-green-700" aria-hidden="true" />
                        <span className="font-semibold text-ink">{EVENT_LABELS[name] || name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 sm:px-4 sm:py-3">
                      <Badge tone="green">{count}</Badge>
                    </td>
                  </tr>
                ))}
              </Table>
            </Card>

            <Card>
              <h2 className="mb-4 font-display text-sm font-extrabold text-ink sm:text-lg">By Page</h2>
              <Table head={["Page", "Events"]} empty="No events.">
                {sortedPages.map(([page, count]) => (
                  <tr key={page}>
                    <td className="max-w-[120px] truncate px-3 py-2.5 font-mono text-[11px] text-ink sm:max-w-none sm:px-4 sm:py-3 sm:text-[13px]">{page}</td>
                    <td className="px-3 py-2.5 sm:px-4 sm:py-3">
                      <Badge>{count}</Badge>
                    </td>
                  </tr>
                ))}
              </Table>
            </Card>
          </div>

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
            <Card>
              <h2 className="mb-1 font-display text-sm font-extrabold text-ink sm:text-lg">Emirates &amp; Network</h2>
              <p className="mb-4 text-xs text-ink/45">
                Explicit emirate selections only (mega menu clicks, emirate page views, filters, job community clicks) — never from page views alone.
              </p>
              <Table head={["Emirate", "Interactions"]} empty="No emirate selections tracked yet.">
                {emirateCounts.map(([name, count]) => (
                  <tr key={name}>
                    <td className="px-3 py-2.5 font-semibold text-ink sm:px-4 sm:py-3">{name}</td>
                    <td className="px-3 py-2.5 sm:px-4 sm:py-3">
                      <Badge tone="green">{count}</Badge>
                    </td>
                  </tr>
                ))}
              </Table>
            </Card>

            <Card>
              <h2 className="mb-4 font-display text-sm font-extrabold text-ink sm:text-lg">Network Pages (Emirates · Jobs · Businesses)</h2>
              <Table head={["Page", "Events"]} empty="No network page views yet.">
                {networkPages.map(([page, count]) => (
                  <tr key={page}>
                    <td className="max-w-[120px] truncate px-3 py-2.5 font-mono text-[11px] text-ink sm:max-w-none sm:px-4 sm:py-3 sm:text-[13px]">{page}</td>
                    <td className="px-3 py-2.5 sm:px-4 sm:py-3">
                      <Badge>{count}</Badge>
                    </td>
                  </tr>
                ))}
              </Table>
            </Card>
          </div>

          <Card>
            <h2 className="mb-4 font-display text-sm font-extrabold text-ink sm:text-lg">Recent Events</h2>
            <Table
              head={["Time", "Event", "Page", "Meta"]}
              empty="No events."
            >
              {events.slice(0, 30).map((e, i) => (
                <tr key={i}>
                  <td className="whitespace-nowrap px-3 py-2.5 text-xs text-ink/50 sm:px-4 sm:py-3">
                    {new Date(e.ts).toLocaleString()}
                  </td>
                  <td className="px-3 py-2.5 sm:px-4 sm:py-3">
                    <Badge tone="green">{EVENT_LABELS[e.name] || e.name}</Badge>
                  </td>
                  <td className="max-w-[120px] truncate px-3 py-2.5 font-mono text-[11px] text-ink/70 sm:max-w-none sm:px-4 sm:py-3 sm:text-[13px]">{e.page}</td>
                  <td className="px-3 py-2.5 text-xs text-ink/45 sm:px-4 sm:py-3">{e.meta ? Object.entries(e.meta).map(([k, v]) => `${k}=${v}`).join(" · ") : "—"}</td>
                </tr>
              ))}
            </Table>
            {events.length > 30 && (
              <p className="px-4 py-3 text-xs text-ink/40">
                Showing the latest 30 of {events.length} events.{" "}
                <a href="/admin/analytics" className="inline-flex items-center gap-0.5 font-bold text-brand-green-800">
                  Reload <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </p>
            )}
          </Card>
        </div>
      )}
    </>
  );
}
