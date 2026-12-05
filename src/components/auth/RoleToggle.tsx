"use client";

import { Building2, KeyRound } from "lucide-react";
import type { Role } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RoleToggle({ value, onChange }: { value: Role; onChange: (r: Role) => void }) {
  const opts: { value: Role; label: string; desc: string; icon: React.ElementType }[] = [
    { value: "tenant", label: "Tenant", desc: "I'm looking to rent", icon: KeyRound },
    { value: "landlord", label: "Landlord", desc: "I have property to let", icon: Building2 },
  ];
  return (
    <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Account type">
      {opts.map((o) => (
        <button
          type="button"
          role="radio"
          aria-checked={value === o.value}
          key={o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "flex items-start gap-3 rounded-2xl border p-4 text-left transition",
            value === o.value ? "border-brand bg-brand-soft/60 ring-4 ring-brand/10" : "border-line hover:border-ink/20",
          )}
        >
          <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full", value === o.value ? "bg-brand text-white" : "bg-canvas text-muted")}>
            <o.icon className="h-4 w-4" />
          </span>
          <span>
            <span className="block text-sm font-medium">{o.label}</span>
            <span className="block text-xs text-muted">{o.desc}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
