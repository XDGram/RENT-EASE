"use client";

import Image from "next/image";
import Link from "next/link";
import { Building2, DollarSign, FileText, Percent, Plus, Wrench } from "lucide-react";
import { useStore } from "@/lib/store";
import { CURRENT_LANDLORD_ID, DEMO_LANDLORD_NAME, landlordTenants, monthlyIncome } from "@/lib/data";
import { formatPrice, timeAgo } from "@/lib/utils";
import { PageHeader, Panel, StatCard, StatusBadge } from "@/components/dashboard/ui";
import { IncomeChart } from "@/components/dashboard/IncomeChart";

export default function LandlordOverview() {
  const { properties, applications, maintenance, user, getProperty } = useStore();
  const mine = properties.filter((p) => p.landlordId === CURRENT_LANDLORD_ID);
  const ids = new Set(mine.map((p) => p.id));
  const apps = applications.filter((a) => ids.has(a.propertyId));
  const pending = apps.filter((a) => a.status === "Pending" || a.status === "Under review");
  const requests = maintenance.filter((m) => ids.has(m.propertyId) && m.status !== "Resolved");
  const occupied = landlordTenants.filter((t) => ids.has(t.propertyId)).length;
  const listed = mine.filter((p) => p.status !== "Draft").length;
  const occupancy = listed ? Math.round((occupied / listed) * 100) : 0;
  const monthly = landlordTenants.filter((t) => ids.has(t.propertyId)).reduce((s, t) => s + t.rent, 0);
  const ytd = monthlyIncome.reduce((s, m) => s + m.amount, 0);
  const firstName = (user?.role === "landlord" ? user.name : DEMO_LANDLORD_NAME).split(" ")[0];

  return (
    <>
      <PageHeader
        title={<>Welcome back, <span className="text-muted">{firstName}</span></>}
        subtitle="An overview of your portfolio, applications and income."
        action={<Link href="/dashboard/landlord/properties/new" className="btn-brand"><Plus className="h-4 w-4" /> Add property</Link>}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard dark icon={DollarSign} label="Monthly rent roll" value={formatPrice(monthly)} hint={`${formatPrice(ytd)} collected this year`} />
        <StatCard icon={Building2} label="Properties" value={mine.length} hint={`${mine.filter((p) => p.status === "Active").length} active · ${mine.filter((p) => p.status === "Draft").length} draft`} />
        <StatCard icon={Percent} label="Occupancy" value={`${occupancy}%`} hint={`${occupied} of ${listed} listed homes let`} />
        <StatCard icon={FileText} label="Pending applications" value={pending.length} hint={`${apps.length} received in total`} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel title="Rental income · last 12 months" action={<Link href="/dashboard/landlord/income" className="text-sm text-muted hover:text-ink">Full report →</Link>}>
          <IncomeChart data={monthlyIncome} />
        </Panel>
        <Panel title="Open maintenance" action={<Link href="/dashboard/landlord/maintenance" className="text-sm text-muted hover:text-ink">Manage →</Link>}>
          {requests.length === 0 ? (
            <p className="text-sm text-muted">No open requests. 🎉</p>
          ) : (
            <ul className="space-y-3">
              {requests.slice(0, 4).map((m) => (
                <li key={m.id} className="flex items-start gap-3 rounded-2xl bg-canvas p-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-brand"><Wrench className="h-4 w-4" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{m.title}</p>
                    <p className="truncate text-xs text-muted">{getProperty(m.propertyId)?.title} · {m.tenantName}</p>
                  </div>
                  <StatusBadge status={m.priority} />
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Latest applications" action={<Link href="/dashboard/landlord/applications" className="text-sm text-muted hover:text-ink">Review →</Link>}>
          <ul className="divide-y divide-line">
            {apps.slice(0, 4).map((a) => (
              <li key={a.id} className="flex items-center gap-3 py-3">
                <Image src={a.applicantAvatar} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{a.applicantName}</p>
                  <p className="truncate text-xs text-muted">{getProperty(a.propertyId)?.title} · {timeAgo(a.createdAt)}</p>
                </div>
                <StatusBadge status={a.status} />
              </li>
            ))}
            {apps.length === 0 && <p className="text-sm text-muted">No applications yet.</p>}
          </ul>
        </Panel>
        <Panel title="Top performing listings" action={<Link href="/dashboard/landlord/properties" className="text-sm text-muted hover:text-ink">All →</Link>}>
          <ul className="divide-y divide-line">
            {[...mine].sort((a, b) => (b.views ?? 0) - (a.views ?? 0)).slice(0, 4).map((p) => (
              <li key={p.id} className="flex items-center gap-3 py-3">
                <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-xl">
                  <Image src={p.images[0]} alt="" fill sizes="64px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={`/apartments/${p.id}`} className="truncate text-sm font-medium hover:text-brand">{p.title}</Link>
                  <p className="text-xs text-muted">{(p.views ?? 0).toLocaleString()} views · {formatPrice(p.price)}/mo</p>
                </div>
                <StatusBadge status={p.status} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
