"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, CreditCard, FileText, Heart, MapPin, MessageSquare, Wrench } from "lucide-react";
import { useStore, getLandlord } from "@/lib/store";
import { CURRENT_RENTAL_ID, CURRENT_TENANT_ID, LEASE, UPCOMING_BILLS } from "@/lib/data";
import { formatDate, formatPrice, timeAgo } from "@/lib/utils";
import { PageHeader, Panel, StatCard, StatusBadge } from "@/components/dashboard/ui";

export default function TenantOverview() {
  const { profile, saved, applications, maintenance, threads, inspections, payments, getProperty } = useStore();
  const rental = getProperty(CURRENT_RENTAL_ID);
  const myApps = applications.filter((a) => a.applicantId === CURRENT_TENANT_ID);
  const openRequests = maintenance.filter((m) => m.tenantId === CURRENT_TENANT_ID && m.status !== "Resolved");
  const myThreads = threads.filter((t) => t.tenantId === CURRENT_TENANT_ID);
  const unread = myThreads.filter((t) => t.unreadFor === "tenant").length;
  const daysToRenewal = Math.max(0, Math.ceil((new Date(LEASE.renewal).getTime() - Date.now()) / 86400000));
  const nextBill = UPCOMING_BILLS.find((b) => !payments.some((p) => p.description === b.description));

  return (
    <>
      <PageHeader
        title={<>Good to see you, <span className="text-muted">{profile.name.split(" ")[0]}</span></>}
        subtitle="Here's what's happening with your home and applications."
        action={<Link href="/apartments" className="btn-dark">Find apartments <ArrowRight className="h-4 w-4" /></Link>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard dark icon={CreditCard} label="Rent renewal" value={rental ? formatPrice(rental.price) : "—"} hint={`Due ${formatDate(LEASE.renewal)} · in ${daysToRenewal} days`} />
        <StatCard icon={Heart} label="Saved apartments" value={saved.length} hint="Across all cities" />
        <StatCard icon={FileText} label="Applications" value={myApps.length} hint={`${myApps.filter((a) => a.status === "Pending" || a.status === "Under review").length} awaiting response`} />
        <StatCard icon={Wrench} label="Open requests" value={openRequests.length} hint="Maintenance & complaints" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        {rental && (
          <Panel title="Current rental" action={<Link href="/dashboard/tenant/rental" className="text-sm text-muted hover:text-ink">Details →</Link>}>
            <div className="grid gap-5 sm:grid-cols-[220px_1fr]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={rental.images[0]} alt={rental.title} fill sizes="240px" className="object-cover" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{rental.title}</h3>
                <p className="mt-1 flex items-center gap-1 text-sm text-muted"><MapPin className="h-3.5 w-3.5" /> {rental.address}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl bg-canvas p-3"><dt className="text-xs text-muted">Annual rent</dt><dd className="font-semibold">{formatPrice(rental.price)}</dd></div>
                  <div className="rounded-2xl bg-canvas p-3"><dt className="text-xs text-muted">Lease ends</dt><dd className="font-semibold">{formatDate(LEASE.end)}</dd></div>
                </dl>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href="/dashboard/tenant/payments" className="btn-brand">{nextBill ? `Pay ${nextBill.description.split(" (")[0].toLowerCase()}` : "Payments"}</Link>
                  <Link href="/dashboard/tenant/maintenance" className="btn-ghost">Report an issue</Link>
                </div>
              </div>
            </div>
          </Panel>
        )}

        <Panel title="Recent messages" action={<Link href="/dashboard/tenant/messages" className="text-sm text-muted hover:text-ink">{unread ? `${unread} unread →` : "Open →"}</Link>}>
          <ul className="space-y-1">
            {myThreads.slice(0, 3).map((t) => {
              const l = getLandlord(t.landlordId);
              const last = t.messages.at(-1);
              return (
                <li key={t.id}>
                  <Link href={`/dashboard/tenant/messages?thread=${t.id}`} className="flex items-center gap-3 rounded-2xl p-2.5 hover:bg-canvas">
                    <Image src={l.avatar} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 text-sm font-medium">{l.name} {t.unreadFor === "tenant" && <span className="h-2 w-2 rounded-full bg-brand" />}</p>
                      <p className="truncate text-xs text-muted">{last?.text}</p>
                    </div>
                    {last && <span className="text-[11px] text-muted">{timeAgo(last.at)}</span>}
                  </Link>
                </li>
              );
            })}
            {myThreads.length === 0 && <p className="flex items-center gap-2 text-sm text-muted"><MessageSquare className="h-4 w-4" /> No messages yet.</p>}
          </ul>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Application status" action={<Link href="/dashboard/tenant/applications" className="text-sm text-muted hover:text-ink">View all →</Link>}>
          {myApps.length === 0 ? (
            <p className="text-sm text-muted">You haven&apos;t applied to any apartments yet.</p>
          ) : (
            <ul className="divide-y divide-line">
              {myApps.slice(0, 4).map((a) => {
                const p = getProperty(a.propertyId);
                return (
                  <li key={a.id} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <Link href={`/apartments/${a.propertyId}`} className="truncate text-sm font-medium hover:text-brand">{p?.title ?? "Listing removed"}</Link>
                      <p className="text-xs text-muted">Applied {timeAgo(a.createdAt)}</p>
                    </div>
                    <StatusBadge status={a.status} />
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>
        <Panel title="Upcoming inspections & payments">
          <ul className="divide-y divide-line">
            {inspections.slice(0, 3).map((i) => (
              <li key={i.id} className="flex items-center gap-3 py-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-soft text-brand-dark"><CalendarDays className="h-4 w-4" /></span>
                <div className="flex-1">
                  <p className="text-sm font-medium">Inspection · {getProperty(i.propertyId)?.title}</p>
                  <p className="text-xs text-muted">{formatDate(i.date)} at {i.time}</p>
                </div>
              </li>
            ))}
            {UPCOMING_BILLS.filter((b) => !payments.some((p) => p.description === b.description)).map((b) => (
              <li key={b.description} className="flex items-center gap-3 py-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-canvas text-muted"><CreditCard className="h-4 w-4" /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{b.description}</p>
                  <p className="text-xs text-muted">Due {formatDate(b.due)}</p>
                </div>
                <span className="text-sm font-semibold">{formatPrice(b.amount)}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
