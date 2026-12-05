"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Briefcase, CalendarDays, Check, Banknote, FileText, Mail, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { CURRENT_LANDLORD_ID } from "@/lib/data";
import type { ApplicationStatus } from "@/lib/types";
import { cn, formatDate, formatPrice, timeAgo } from "@/lib/utils";
import { PageHeader, StatusBadge } from "@/components/dashboard/ui";
import { EmptyState } from "@/components/EmptyState";

export default function LandlordApplications() {
  const { applications, properties, setApplicationStatus, getProperty, toast } = useStore();
  const ids = new Set(properties.filter((p) => p.landlordId === CURRENT_LANDLORD_ID).map((p) => p.id));
  const [filter, setFilter] = useState<"All" | ApplicationStatus>("All");
  const all = applications.filter((a) => ids.has(a.propertyId));
  const list = all.filter((a) => filter === "All" || a.status === filter);

  const decide = (id: string, status: ApplicationStatus, name: string) => {
    setApplicationStatus(id, status);
    toast(status === "Approved" ? `${name}'s application approved` : status === "Declined" ? `${name}'s application declined` : `Marked as ${status.toLowerCase()}`, status === "Declined" ? "info" : "success");
  };

  return (
    <>
      <PageHeader title={<>Rental <span className="text-muted">applications</span></>} subtitle="Review applicants and make decisions on your listings." />
      <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto">
        {(["All", "Pending", "Under review", "Approved", "Declined"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={cn("shrink-0 rounded-full px-4 py-2 text-sm", filter === f ? "bg-ink text-white" : "bg-canvas text-ink-soft hover:bg-sand")}>
            {f} <span className="opacity-60">({f === "All" ? all.length : all.filter((a) => a.status === f).length})</span>
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <EmptyState icon={FileText} title="No applications" description="Applications for your listings will appear here." />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {list.map((a) => {
            const p = getProperty(a.propertyId);
            const ratio = p ? ((a.income * 12) / p.price).toFixed(1) : "—";
            const open = a.status === "Pending" || a.status === "Under review";
            return (
              <article key={a.id} className="flex flex-col rounded-[26px] border border-line p-5">
                <div className="flex items-start gap-3">
                  <Image src={a.applicantAvatar} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{a.applicantName}</p>
                    <p className="truncate text-xs text-muted">
                      for <Link href={`/apartments/${a.propertyId}`} className="text-brand-dark hover:underline">{p?.title}</Link> · {timeAgo(a.createdAt)}
                    </p>
                  </div>
                  <StatusBadge status={a.status} />
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2 rounded-2xl bg-canvas p-3"><Briefcase className="h-4 w-4 text-muted" /><span className="truncate">{a.occupation}</span></div>
                  <div className="flex items-center gap-2 rounded-2xl bg-canvas p-3"><Banknote className="h-4 w-4 text-muted" />{formatPrice(a.income)}/mo <span className="text-xs text-muted">(earns {ratio}× the rent)</span></div>
                  <div className="flex items-center gap-2 rounded-2xl bg-canvas p-3"><CalendarDays className="h-4 w-4 text-muted" />Move-in {formatDate(a.moveIn, { month: "short", day: "numeric" })}</div>
                  <div className="flex items-center gap-2 rounded-2xl bg-canvas p-3"><FileText className="h-4 w-4 text-muted" />{a.leaseMonths / 12}-year lease</div>
                </dl>
                <p className="mt-4 flex-1 text-sm text-ink-soft">“{a.message}”</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {open ? (
                    <>
                      <button onClick={() => decide(a.id, "Approved", a.applicantName)} className="btn-dark"><Check className="h-4 w-4" /> Approve</button>
                      <button onClick={() => decide(a.id, "Declined", a.applicantName)} className="btn-ghost"><X className="h-4 w-4" /> Decline</button>
                      {a.status === "Pending" && <button onClick={() => decide(a.id, "Under review", a.applicantName)} className="btn text-ink-soft hover:bg-canvas">Mark under review</button>}
                    </>
                  ) : (
                    <button onClick={() => decide(a.id, "Pending", a.applicantName)} className="btn-ghost">Reopen</button>
                  )}
                  <a href={`mailto:${a.applicantEmail}`} onClick={(e) => { e.preventDefault(); toast(`Email to ${a.applicantEmail} simulated`, "info"); }} className="btn text-ink-soft hover:bg-canvas"><Mail className="h-4 w-4" /> Email</a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
