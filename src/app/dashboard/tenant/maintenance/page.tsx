"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Plus, Wrench } from "lucide-react";
import { useStore } from "@/lib/store";
import { CURRENT_RENTAL_ID, CURRENT_TENANT_ID } from "@/lib/data";
import type { MaintenancePriority, MaintenanceRequest } from "@/lib/types";
import { cn, timeAgo } from "@/lib/utils";
import { PageHeader, StatusBadge } from "@/components/dashboard/ui";
import { EmptyState } from "@/components/EmptyState";
import { Modal } from "@/components/Modal";

const CATEGORIES: MaintenanceRequest["category"][] = ["Plumbing", "Electrical", "Water supply", "Appliance", "Security", "Noise complaint", "Other"];
const PRIORITIES: MaintenancePriority[] = ["Low", "Medium", "High"];

export default function MaintenancePage() {
  const { maintenance, submitMaintenance, getProperty, toast } = useStore();
  const mine = maintenance.filter((m) => m.tenantId === CURRENT_TENANT_ID);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"All" | "Open" | "In progress" | "Resolved">("All");
  const [form, setForm] = useState({ category: CATEGORIES[0], priority: "Medium" as MaintenancePriority, title: "", description: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [stage, setStage] = useState<"form" | "loading" | "done">("form");
  const list = mine.filter((m) => tab === "All" || m.status === tab);

  const close = () => {
    setOpen(false);
    setTimeout(() => {
      setStage("form");
      setForm({ category: CATEGORIES[0], priority: "Medium", title: "", description: "" });
      setErrors({});
    }, 300);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.title.trim().length < 4) errs.title = "Give the issue a short title";
    if (form.description.trim().length < 15) errs.description = "Describe the issue in a bit more detail (15+ characters)";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStage("loading");
    setTimeout(() => {
      submitMaintenance({ ...form, title: form.title.trim(), description: form.description.trim(), propertyId: CURRENT_RENTAL_ID });
      toast("Request submitted to your landlord");
      setStage("done");
    }, 900);
  };

  return (
    <>
      <PageHeader
        title={<>Maintenance <span className="text-muted">& complaints</span></>}
        subtitle="Report repairs or raise a complaint, and follow progress in real time."
        action={<button onClick={() => setOpen(true)} className="btn-brand"><Plus className="h-4 w-4" /> New request</button>}
      />
      <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto">
        {(["All", "Open", "In progress", "Resolved"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={cn("shrink-0 rounded-full px-4 py-2 text-sm", tab === t ? "bg-ink text-white" : "bg-canvas text-ink-soft hover:bg-sand")}>
            {t} <span className="opacity-60">({t === "All" ? mine.length : mine.filter((m) => m.status === t).length})</span>
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <EmptyState icon={Wrench} title="Nothing here" description="You have no requests in this category." action={<button onClick={() => setOpen(true)} className="btn-dark">Submit a request</button>} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {list.map((m) => (
            <article key={m.id} className="rounded-[26px] border border-line p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-soft text-brand-dark"><Wrench className="h-4 w-4" /></span>
                  <div>
                    <h3 className="font-semibold">{m.title}</h3>
                    <p className="text-xs text-muted">{m.category} · {getProperty(m.propertyId)?.title} · {timeAgo(m.createdAt)}</p>
                  </div>
                </div>
                <StatusBadge status={m.status} />
              </div>
              <p className="mt-4 text-sm text-ink-soft">{m.description}</p>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted">
                Priority <StatusBadge status={m.priority} />
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal open={open} onClose={close} title={stage === "done" ? "Request submitted" : "New maintenance request"}>
        {stage === "done" ? (
          <div className="py-4 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-soft text-brand"><CheckCircle2 className="h-8 w-8" /></span>
            <p className="mx-auto mt-4 max-w-xs text-sm text-muted">Your landlord has been notified and will update the status here once work is scheduled.</p>
            <button onClick={close} className="btn-dark mt-6">Done</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-4">
            <div>
              <p className="label">Category</p>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button type="button" key={c} onClick={() => setForm((f) => ({ ...f, category: c }))} className={cn("chip border py-1.5", form.category === c ? "border-ink bg-ink text-white" : "border-line")}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="label">Priority</p>
              <div className="grid grid-cols-3 gap-2">
                {PRIORITIES.map((p) => (
                  <button type="button" key={p} onClick={() => setForm((f) => ({ ...f, priority: p }))} className={cn("rounded-full border py-2 text-sm", form.priority === p ? "border-brand bg-brand-soft text-brand-dark" : "border-line")}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label" htmlFor="m-title">Title</label>
              <input id="m-title" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="e.g. Generator not coming on" className="input" />
              {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
            </div>
            <div>
              <label className="label" htmlFor="m-desc">Description</label>
              <textarea id="m-desc" rows={4} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="What's happening, where, and since when?" className="input resize-none" />
              {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description}</p>}
            </div>
            <button disabled={stage === "loading"} className="btn-dark w-full py-3">
              {stage === "loading" && <Loader2 className="h-4 w-4 animate-spin" />} Submit request
            </button>
          </form>
        )}
      </Modal>
    </>
  );
}
