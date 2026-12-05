"use client";

import { useState } from "react";
import { Wrench } from "lucide-react";
import { useStore } from "@/lib/store";
import { CURRENT_LANDLORD_ID } from "@/lib/data";
import type { MaintenanceStatus } from "@/lib/types";
import { cn, timeAgo } from "@/lib/utils";
import { PageHeader, StatusBadge } from "@/components/dashboard/ui";
import { EmptyState } from "@/components/EmptyState";

const COLUMNS: MaintenanceStatus[] = ["Open", "In progress", "Resolved"];

export default function LandlordMaintenance() {
  const { maintenance, properties, setMaintenanceStatus, getProperty, toast } = useStore();
  const ids = new Set(properties.filter((p) => p.landlordId === CURRENT_LANDLORD_ID).map((p) => p.id));
  const mine = maintenance.filter((m) => ids.has(m.propertyId));
  const [mobileCol, setMobileCol] = useState<MaintenanceStatus>("Open");

  if (mine.length === 0)
    return (
      <>
        <PageHeader title={<>Maintenance <span className="text-muted">requests</span></>} />
        <EmptyState icon={Wrench} title="No requests" description="Tenant maintenance requests and complaints will appear here." />
      </>
    );

  return (
    <>
      <PageHeader title={<>Maintenance <span className="text-muted">requests</span></>} subtitle="Move requests through the workflow — tenants see status updates instantly." />
      <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto lg:hidden">
        {COLUMNS.map((c) => (
          <button key={c} onClick={() => setMobileCol(c)} className={cn("shrink-0 rounded-full px-4 py-2 text-sm", mobileCol === c ? "bg-ink text-white" : "bg-canvas text-ink-soft")}>
            {c} ({mine.filter((m) => m.status === c).length})
          </button>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {COLUMNS.map((col) => {
          const items = mine.filter((m) => m.status === col);
          return (
            <section key={col} className={cn("rounded-[26px] bg-canvas p-4", mobileCol !== col && "hidden lg:block")}>
              <h2 className="mb-4 flex items-center justify-between px-1 text-sm font-semibold">
                {col} <span className="grid h-6 min-w-6 place-items-center rounded-full bg-white px-2 text-xs">{items.length}</span>
              </h2>
              <div className="space-y-3">
                {items.map((m) => (
                  <article key={m.id} className="rounded-2xl bg-white p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold">{m.title}</h3>
                      <StatusBadge status={m.priority} />
                    </div>
                    <p className="mt-1 text-xs text-muted">{m.category} · {getProperty(m.propertyId)?.title}</p>
                    <p className="mt-3 text-sm text-ink-soft">{m.description}</p>
                    <p className="mt-3 text-xs text-muted">Reported by {m.tenantName} · {timeAgo(m.createdAt)}</p>
                    <div className="mt-3 flex gap-1.5">
                      {COLUMNS.filter((c) => c !== col).map((c) => (
                        <button
                          key={c}
                          onClick={() => {
                            setMaintenanceStatus(m.id, c);
                            toast(`“${m.title}” moved to ${c}`);
                          }}
                          className="flex-1 rounded-full border border-line py-1.5 text-xs hover:border-ink/30 hover:bg-canvas"
                        >
                          {c === "Resolved" ? "Mark resolved" : c === "In progress" ? "Start work" : "Reopen"}
                        </button>
                      ))}
                    </div>
                  </article>
                ))}
                {items.length === 0 && <p className="px-1 py-6 text-center text-xs text-muted">Nothing here</p>}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
