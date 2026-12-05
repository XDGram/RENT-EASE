"use client";

import { Building2, CreditCard, FileText, Heart, LayoutDashboard, MessageSquare, Settings, Wrench } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { useStore } from "@/lib/store";
import { AVATARS, CURRENT_TENANT_ID } from "@/lib/data";

export default function TenantLayout({ children }: { children: React.ReactNode }) {
  const { saved, applications, threads, maintenance, profile } = useStore();
  const base = "/dashboard/tenant";
  const nav = [
    { href: base, label: "Overview", icon: LayoutDashboard },
    { href: `${base}/saved`, label: "Saved apartments", icon: Heart, badge: saved.length },
    { href: `${base}/applications`, label: "Applications", icon: FileText, badge: applications.filter((a) => a.applicantId === CURRENT_TENANT_ID && (a.status === "Pending" || a.status === "Under review")).length },
    { href: `${base}/rental`, label: "My rental", icon: Building2 },
    { href: `${base}/payments`, label: "Payments", icon: CreditCard },
    { href: `${base}/messages`, label: "Messages", icon: MessageSquare, badge: threads.filter((t) => t.tenantId === CURRENT_TENANT_ID && t.unreadFor === "tenant").length },
    { href: `${base}/maintenance`, label: "Maintenance", icon: Wrench, badge: maintenance.filter((m) => m.tenantId === CURRENT_TENANT_ID && m.status !== "Resolved").length },
    { href: `${base}/settings`, label: "Profile settings", icon: Settings },
  ];
  return (
    <DashboardShell role="tenant" nav={nav} user={{ name: profile.name, avatar: AVATARS.f2, subtitle: "Tenant account" }}>
      {children}
    </DashboardShell>
  );
}
