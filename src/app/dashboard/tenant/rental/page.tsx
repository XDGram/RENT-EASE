"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, CalendarDays, Download, FileText, Home, Mail, MapPin, MessageSquare, Phone, ShieldCheck } from "lucide-react";
import { useStore, getLandlord } from "@/lib/store";
import { CURRENT_RENTAL_ID, CURRENT_TENANT_ID, LEASE } from "@/lib/data";
import { formatDate, formatPrice } from "@/lib/utils";
import { PageHeader, Panel } from "@/components/dashboard/ui";
import { amenityIcon } from "@/components/details/amenityIcons";

const docs = [
  { name: "Signed lease agreement.pdf", size: "1.2 MB" },
  { name: "Move-in inspection report.pdf", size: "860 KB" },
  { name: "House rules & building guide.pdf", size: "420 KB" },
];

export default function RentalPage() {
  const { getProperty, threads, toast } = useStore();
  const p = getProperty(CURRENT_RENTAL_ID);
  if (!p) return <p className="text-muted">No active rental.</p>;
  const landlord = getLandlord(p.landlordId);
  const thread = threads.find((t) => t.propertyId === p.id && t.tenantId === CURRENT_TENANT_ID);
  const start = new Date(LEASE.start);
  const end = new Date(LEASE.end);
  const progress = Math.min(100, Math.max(0, ((Date.now() - start.getTime()) / (end.getTime() - start.getTime())) * 100));

  return (
    <>
      <PageHeader title={<>My <span className="text-muted">rental</span></>} subtitle="Everything about your current home in one place." />
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <div className="overflow-hidden rounded-[26px] border border-line">
            <div className="relative h-60 sm:h-72">
              <Image src={p.images[0]} alt={p.title} fill sizes="(max-width:1280px) 100vw, 60vw" className="object-cover" />
              <span className="chip absolute left-4 top-4 bg-white text-ink"><Home className="h-3 w-3" /> Your home</span>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-medium tracking-tight">{p.title}</h2>
              <p className="mt-1 flex items-center gap-1 text-sm text-muted"><MapPin className="h-4 w-4" /> {p.address}</p>
              <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Annual rent", formatPrice(p.price)],
                  ["Caution fee held", formatPrice(p.price * 0.1)],
                  ["Service charge", `${formatPrice(p.serviceCharge ?? 0)}/yr`],
                  ["Area", `${p.area} m²`],
                ].map(([k, v]) => (
                  <div key={String(k)} className="rounded-2xl bg-canvas p-4">
                    <dt className="text-xs text-muted">{k}</dt>
                    <dd className="mt-1 font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6">
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-brand" /> Lease term</span>
                  <span className="text-muted">{formatDate(LEASE.start)} → {formatDate(LEASE.end)}</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${progress}%` }} />
                </div>
                <p className="mt-2 text-xs text-muted">{Math.round(progress)}% of your lease completed · renewal due {formatDate(LEASE.renewal)}</p>
              </div>
            </div>
          </div>

          <Panel title="Included amenities">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {p.amenities.map((a) => {
                const Icon = amenityIcon(a);
                return (
                  <div key={a} className="flex items-center gap-2.5 rounded-2xl bg-canvas px-4 py-3 text-sm"><Icon className="h-4 w-4 text-brand" /> {a}</div>
                );
              })}
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Your landlord">
            <div className="flex items-center gap-3">
              <Image src={landlord.avatar} alt="" width={52} height={52} className="h-13 w-13 rounded-full object-cover" />
              <div>
                <p className="flex items-center gap-1.5 font-semibold">{landlord.name} {landlord.verified && <BadgeCheck className="h-4 w-4 text-brand" />}</p>
                <p className="text-xs text-muted">Responds {landlord.responseTime}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2.5 text-sm text-ink-soft">
              <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-muted" /> {landlord.phone}</li>
              <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-muted" /> {landlord.email}</li>
            </ul>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <Link href={`/dashboard/tenant/messages${thread ? `?thread=${thread.id}` : ""}`} className="btn-dark"><MessageSquare className="h-4 w-4" /> Message</Link>
              <Link href="/dashboard/tenant/maintenance" className="btn-ghost">Report issue</Link>
            </div>
          </Panel>

          <Panel title="Documents">
            <ul className="space-y-2">
              {docs.map((d) => (
                <li key={d.name} className="flex items-center gap-3 rounded-2xl bg-canvas p-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-brand"><FileText className="h-4 w-4" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{d.name}</p>
                    <p className="text-xs text-muted">{d.size}</p>
                  </div>
                  <button onClick={() => toast(`${d.name} — download simulated in this demo`, "info")} aria-label={`Download ${d.name}`} className="grid h-9 w-9 place-items-center rounded-full hover:bg-white">
                    <Download className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </Panel>

          <div className="flex items-start gap-3 rounded-[26px] bg-brand-soft p-5 text-sm text-brand-dark">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
            Your refundable caution fee is held by RentEase and returned within 14 days of your lease ending, less any agreed repairs.
          </div>
        </div>
      </div>
    </>
  );
}
