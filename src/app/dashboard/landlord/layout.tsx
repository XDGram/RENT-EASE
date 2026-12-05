"use client";

import { Building2, FileText, LayoutDashboard, MessageSquare, PlusCircle, TrendingUp, Users, Wrench } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { useStore, getLandlord } from "@/lib/store";
import { CURRENT_LANDLORD_ID } from "@/lib/data";

export default function LandlordLayout({ children }: { children: React.ReactNode }) {
  const { properties, applications, threads, maintenance, user } = useStore();
  const me = getLandlord(CURRENT_LANDLORD_ID);
  const myIds = new Set(properties.filter((p) => p.landlordId === CURRENT_LANDLORD_ID).map((p) => p.id));
  const base = "/dashboard/landlord";
  const nav = [
    { href: base, label: "Overview", icon: LayoutDashboard },
    { href: `${base}/properties`, label: "My properties", icon: Building2, badge: myIds.size },
    { href: `${base}/properties/new`, label: "Add property", icon: PlusCircle },
    { href: `${base}/applications`, label: "Applications", icon: FileText, badge: applications.filter((a) => myIds.has(a.propertyId) && (a.status === "Pending" || a.status === "Under review")).length },
    { href: `${base}/tenants`, label: "Tenants", icon: Users },
    { href: `${base}/messages`, label: "Messages", icon: MessageSquare, badge: threads.filter((t) => t.landlordId === CURRENT_LANDLORD_ID && t.unreadFor === "landlord").length },
    { href: `${base}/maintenance`, label: "Maintenance", icon: Wrench, badge: maintenance.filter((m) => myIds.has(m.propertyId) && m.status === "Open").length },
    { href: `${base}/income`, label: "Rental income", icon: TrendingUp },
  ];
  return (
    <DashboardShell
      role="landlord"
      nav={nav}
      user={{ name: user?.role === "landlord" ? user.name : me.name, avatar: me.avatar, subtitle: "Landlord · Verified" }}
    >
      {children}
    </DashboardShell>
  );
}
