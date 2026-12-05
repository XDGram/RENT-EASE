import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageHeader({ title, subtitle, action }: { title: React.ReactNode; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-1.5 text-sm text-muted">{subtitle}</p>}
      </div>
      {action && <div className="flex shrink-0 flex-wrap gap-2">{action}</div>}
    </div>
  );
}

export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  dark = false,
}: {
  icon: LucideIcon;
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className={cn("min-w-0 rounded-[26px] p-5 sm:p-6", dark ? "bg-ink text-white" : "bg-canvas")}>
      <div className="flex items-center justify-between">
        <p className={cn("text-sm", dark ? "text-white/60" : "text-muted")}>{label}</p>
        <span className={cn("grid h-9 w-9 place-items-center rounded-full", dark ? "bg-brand text-white" : "bg-white text-brand")}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-tight">{value}</p>
      {hint && <p className={cn("mt-1 text-xs", dark ? "text-white/50" : "text-muted")}>{hint}</p>}
    </div>
  );
}

const tones: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-700",
  "Under review": "bg-blue-50 text-blue-700",
  Approved: "bg-emerald-50 text-emerald-700",
  Declined: "bg-red-50 text-red-600",
  Paid: "bg-emerald-50 text-emerald-700",
  Overdue: "bg-red-50 text-red-600",
  Open: "bg-amber-50 text-amber-700",
  "In progress": "bg-blue-50 text-blue-700",
  Resolved: "bg-emerald-50 text-emerald-700",
  Active: "bg-emerald-50 text-emerald-700",
  Draft: "bg-canvas text-muted",
  Rented: "bg-brand-soft text-brand-dark",
  High: "bg-red-50 text-red-600",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-canvas text-muted",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn("chip whitespace-nowrap", tones[status] ?? "bg-canvas text-muted")}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function Panel({ title, action, children, className }: { title?: React.ReactNode; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("min-w-0 rounded-[26px] border border-line bg-white p-5 sm:p-6", className)}>
      {(title || action) && (
        <div className="mb-5 flex items-center justify-between gap-3">
          {title && <h2 className="font-semibold tracking-tight">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
