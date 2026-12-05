"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FileText } from "lucide-react";
import { useStore } from "@/lib/store";
import { CURRENT_TENANT_ID } from "@/lib/data";
import { cn, formatDate, formatPrice } from "@/lib/utils";
import { PageHeader, StatusBadge } from "@/components/dashboard/ui";
import { EmptyState } from "@/components/EmptyState";
import { Modal } from "@/components/Modal";

const STEPS = ["Submitted", "Under review", "Decision"];

export default function TenantApplications() {
  const { applications, getProperty, withdrawApplication, toast } = useStore();
  const [confirm, setConfirm] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");
  const mine = applications.filter((a) => a.applicantId === CURRENT_TENANT_ID && (filter === "All" || a.status === filter));

  return (
    <>
      <PageHeader title={<>Rental <span className="text-muted">applications</span></>} subtitle="Track every application you've sent to landlords." action={<Link href="/apartments" className="btn-dark">Apply to more</Link>} />
      <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto">
        {["All", "Pending", "Under review", "Approved", "Declined"].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={cn("shrink-0 rounded-full px-4 py-2 text-sm", filter === f ? "bg-ink text-white" : "bg-canvas text-ink-soft hover:bg-sand")}>
            {f}
          </button>
        ))}
      </div>
      {mine.length === 0 ? (
        <EmptyState icon={FileText} title="No applications here" description="When you apply for an apartment, you'll be able to follow its progress here." action={<Link href="/apartments" className="btn-dark">Find an apartment</Link>} />
      ) : (
        <div className="space-y-4">
          {mine.map((a) => {
            const p = getProperty(a.propertyId);
            const step = a.status === "Pending" ? 0 : a.status === "Under review" ? 1 : 2;
            return (
              <article key={a.id} className="grid gap-5 rounded-[26px] border border-line p-5 md:grid-cols-[160px_1fr_auto]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand">
                  {p && <Image src={p.images[0]} alt="" fill sizes="160px" className="object-cover" />}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/apartments/${a.propertyId}`} className="font-semibold hover:text-brand">{p?.title ?? "Listing removed"}</Link>
                    <StatusBadge status={a.status} />
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {p ? `${p.neighborhood}, ${p.city} · ${formatPrice(p.price)}/yr` : ""} · Move-in {formatDate(a.moveIn)} · {a.leaseMonths / 12}-year lease
                  </p>
                  <p className="mt-3 line-clamp-2 text-sm text-ink-soft">“{a.message}”</p>
                  <ol className="mt-4 flex items-center gap-2">
                    {STEPS.map((s, i) => (
                      <li key={s} className="flex flex-1 items-center gap-2">
                        <span className={cn("h-1.5 flex-1 rounded-full", i <= step ? (a.status === "Declined" && i === 2 ? "bg-red-400" : "bg-brand") : "bg-sand")} />
                        <span className={cn("hidden text-[11px] sm:inline", i <= step ? "text-ink" : "text-muted")}>{i === 2 && step === 2 ? a.status : s}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="flex gap-2 md:flex-col">
                  <Link href={`/apartments/${a.propertyId}`} className="btn-ghost">View listing</Link>
                  {(a.status === "Pending" || a.status === "Under review") && (
                    <button onClick={() => setConfirm(a.id)} className="btn text-red-500 hover:bg-red-50">Withdraw</button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
      <Modal open={!!confirm} onClose={() => setConfirm(null)} title="Withdraw application?">
        <p className="text-sm text-muted">The landlord will no longer see this application. You can apply again later.</p>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={() => setConfirm(null)} className="btn-ghost">Cancel</button>
          <button
            onClick={() => {
              if (confirm) withdrawApplication(confirm);
              setConfirm(null);
              toast("Application withdrawn", "info");
            }}
            className="btn bg-red-500 text-white hover:bg-red-600"
          >
            Withdraw
          </button>
        </div>
      </Modal>
    </>
  );
}
