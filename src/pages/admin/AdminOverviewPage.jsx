import React from "react";
import { Link } from "react-router-dom";
import { Users, Inbox, Package, Tags, Building2, ArrowRight, Database, Clock, Globe, ClipboardList, Briefcase } from "lucide-react";
import { AdminHeader, Stat, Card, Badge } from "./AdminUI";
import { data } from "../../lib/data";
import { AnalyticsService, SubmissionService } from "../../lib/services";
import { useStore } from "../../lib/store";

export default function AdminOverviewPage() {
  const storeState = useStore();
  const groups = data.getGroups();
  const categories = data.getCategories();
  const packages = data.getPackages();
  const re = data.getRealEstate();
  const subs = data.getSubmissions();
  const events = data.getEvents();
  const subStats = SubmissionService.stats();
  const emirates = data.getEmirates();
  const requests = data.getRequests();
  const companies = data.getCompanies();
  const totalEvents = events.length;
  const lastEvent = events[0] || null;
  const recentSubs = subs.slice(0, 5);

  return (
    <>
      <AdminHeader
        title="Dashboard"
        description="Everything in this demo is stored locally in your browser — nothing is shared with other visitors."
        actions={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-red-600/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-red-700 sm:text-[11px]">
            <Database className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" /> Local demo
          </span>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Stat icon={Users} label="Groups" value={groups.length} hint={`${groups.filter((g) => g.visible !== false).length} visible`} />
        <Stat icon={Inbox} label="Submissions" value={subs.length} tone="red" hint={`${subStats.byStatus.Approved || 0} approved`} />
        <Stat icon={Package} label="Packages" value={packages.length} hint={`${packages.filter((p) => p.popular).length} popular`} />
        <Stat icon={Tags} label="Categories" value={categories.length} hint={`${re.communities.length} RE communities`} />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-4 lg:grid-cols-3">
        <Stat icon={Globe} label="Emirates" value={emirates.length} hint={`${emirates.filter((e) => e.visible !== false).length} visible`} />
        <Stat icon={ClipboardList} label="Requests" value={requests.length} tone="red" hint={`${requests.filter((r) => r.status === "Pending").length} pending`} />
        <Stat icon={Briefcase} label="Companies" value={companies.length} hint={`${companies.filter((c) => c.status === "approved").length} approved`} />
      </div>

      <div className="mt-5 grid gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Card>
          <div className="mb-3 flex items-center justify-between sm:mb-4">
            <h2 className="text-sm font-extrabold text-ink sm:text-lg">Recent Submissions</h2>
            <Link to="/admin/submissions" className="inline-flex items-center gap-1 text-xs font-bold text-brand-green-800 hover:underline sm:text-sm">
              View all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          {recentSubs.length > 0 ? (
            <ul className="divide-y divide-ink/6">
              {recentSubs.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-2 py-2.5 sm:gap-3 sm:py-3">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-ink sm:text-sm">{s.formData.title || "Untitled ad"}</p>
                    <p className="text-[11px] text-ink/50 sm:text-xs">{s.refId} · {s.category}</p>
                  </div>
                  <Badge tone={s.status === "Approved" ? "green" : s.status === "Rejected" ? "red" : s.status === "Submitted" ? "amber" : "gray"}>
                    {s.status}
                  </Badge>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border border-dashed border-ink/15 bg-cream/50 p-6 text-center sm:p-8">
              <p className="text-xs font-semibold text-ink/60 sm:text-sm">No submissions yet</p>
            </div>
          )}
        </Card>

        <Card>
          <div className="mb-3 flex items-center justify-between sm:mb-4">
            <h2 className="text-sm font-extrabold text-ink sm:text-lg">Recent Activity</h2>
            <Link to="/admin/analytics" className="inline-flex items-center gap-1 text-xs font-bold text-brand-green-800 hover:underline sm:text-sm">
              Analytics <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          {totalEvents > 0 ? (
            <>
              <p className="text-xs text-ink/55 sm:text-sm">
                <span className="text-lg font-extrabold text-ink sm:text-2xl">{totalEvents}</span> tracked events
              </p>
              <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
                {events.slice(0, 5).map((e, i) => (
                  <li key={i} className="flex items-center justify-between gap-2 rounded-xl bg-cream/60 px-3 py-2 sm:rounded-2xl sm:px-3.5 sm:py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-ink sm:text-sm">{e.name}</p>
                      <p className="truncate text-[11px] text-ink/50 sm:text-xs">{e.page}</p>
                    </div>
                    <span className="shrink-0 text-[10px] font-semibold text-ink/40 sm:text-[11px]">
                      {new Date(e.ts).toLocaleTimeString()}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-ink/15 bg-cream/50 p-6 text-center sm:p-8">
              <Clock className="mx-auto h-5 w-5 text-ink/30 sm:h-6 sm:w-6" aria-hidden="true" />
              <p className="mt-2 text-xs font-semibold text-ink/60 sm:text-sm">No tracked events yet</p>
            </div>
          )}
        </Card>
      </div>

      <div className="mt-5 grid gap-3 sm:mt-6 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { to: "/admin/emirates", icon: Globe, title: "Network Builder", desc: "Manage emirates, categories and order." },
          { to: "/admin/requests", icon: ClipboardList, title: "Requests Inbox", desc: "Approve community, business and employer requests." },
          { to: "/admin/groups", icon: Users, title: "Manage Groups", desc: "Add, edit, feature or hide WhatsApp communities." },
          { to: "/admin/companies", icon: Briefcase, title: "Employer Access", desc: "Assign communities and status to companies." },
          { to: "/admin/submissions", icon: Inbox, title: "Review Submissions", desc: "Approve, reject or publish incoming ads." },
        ].map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="group flex items-start gap-3 rounded-2xl border border-ink/8 bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-green-700/30 hover:shadow-lift sm:rounded-3xl sm:p-5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-uae-green-gradient text-white shadow-glowGreen sm:h-11 sm:w-11 sm:rounded-2xl">
              <l.icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-ink">{l.title}</h3>
              <p className="mt-0.5 text-[12px] leading-relaxed text-ink/55 sm:text-[13px]">{l.desc}</p>
            </div>
            <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-ink/25 transition-colors group-hover:text-brand-green-700" aria-hidden="true" />
          </Link>
        ))}
      </div>

      <p className="mt-5 text-[11px] leading-relaxed text-ink/40 sm:text-xs">
        storeVersion: {storeState.version} · events: {totalEvents} · subs: {subs.length}
      </p>
    </>
  );
}
