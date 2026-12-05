"use client";

import Image from "next/image";
import Link from "next/link";
import { Bell, Mail, Phone, Users } from "lucide-react";
import { useStore } from "@/lib/store";
import { CURRENT_LANDLORD_ID, landlordTenants } from "@/lib/data";
import { formatDate, formatPrice } from "@/lib/utils";
import { PageHeader, StatusBadge } from "@/components/dashboard/ui";
import { EmptyState } from "@/components/EmptyState";

export default function TenantsPage() {
  const { properties, getProperty, threads, toast } = useStore();
  const ids = new Set(properties.filter((p) => p.landlordId === CURRENT_LANDLORD_ID).map((p) => p.id));
  const tenants = landlordTenants.filter((t) => ids.has(t.propertyId));

  return (
    <>
      <PageHeader title={<>Your <span className="text-muted">tenants</span></>} subtitle="Lease terms, contact details and renewal status at a glance." />
      {tenants.length === 0 ? (
        <EmptyState icon={Users} title="No tenants yet" description="Once you approve an applicant and they move in, they'll appear here." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tenants.map((t) => {
            const p = getProperty(t.propertyId);
            const thread = threads.find((th) => th.landlordId === CURRENT_LANDLORD_ID && th.tenantName === t.name);
            const totalDays = (new Date(t.leaseEnd).getTime() - new Date(t.leaseStart).getTime()) / 86400000;
            const left = Math.max(0, Math.round((new Date(t.leaseEnd).getTime() - Date.now()) / 86400000));
            const pct = Math.min(100, Math.max(0, 100 - (left / totalDays) * 100));
            return (
              <article key={t.id} className="rounded-[26px] border border-line p-5">
                <div className="flex items-center gap-3">
                  <Image src={t.avatar} alt="" width={52} height={52} className="h-13 w-13 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{t.name}</p>
                    <Link href={`/apartments/${t.propertyId}`} className="truncate text-xs text-muted hover:text-brand">{p?.title}</Link>
                  </div>
                  <StatusBadge status={t.paymentStatus} />
                </div>
                <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                  <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-muted" /> <span className="truncate">{t.email}</span></li>
                  <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-muted" /> {t.phone}</li>
                </ul>
                <div className="mt-4 rounded-2xl bg-canvas p-4">
                  <div className="flex justify-between text-xs text-muted">
                    <span>{formatDate(t.leaseStart)}</span>
                    <span>{formatDate(t.leaseEnd)}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand-dark">
                    <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="mt-3 flex justify-between text-sm">
                    <span className="font-semibold">{formatPrice(t.rent)}/yr</span>
                    <span className="text-muted">{left > 0 ? `${left} days left` : "Renewal overdue"}</span>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Link href={`/dashboard/landlord/messages${thread ? `?thread=${thread.id}` : ""}`} className="btn-dark flex-1">Message</Link>
                  {t.paymentStatus !== "Paid" && (
                    <button onClick={() => toast(`Renewal reminder sent to ${t.name}`)} className="btn-ghost flex-1"><Bell className="h-4 w-4" /> Remind</button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
