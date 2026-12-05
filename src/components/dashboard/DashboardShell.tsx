"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeftRight, Globe, LogOut, Menu, X, type LucideIcon } from "lucide-react";
import { Logo } from "../Logo";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
}

export function DashboardShell({
  role,
  nav,
  user,
  children,
}: {
  role: "tenant" | "landlord";
  nav: NavItem[];
  user: { name: string; avatar: string; subtitle: string };
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, toast, user: authUser } = useStore();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const base = `/dashboard/${role}`;
  // Highlight the most specific matching item (e.g. "Add property" over "My properties")
  const activeHref = nav
    .filter((n) => (n.href === base ? pathname === base : pathname === n.href || pathname.startsWith(`${n.href}/`)))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
  const isActive = (href: string) => href === activeHref;
  const other = role === "tenant" ? "landlord" : "tenant";

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="px-6 pb-6 pt-6">
        <Logo />
      </div>
      <div className="mx-4 mb-4 flex items-center gap-3 rounded-2xl bg-white p-3">
        <Image src={user.avatar} alt={user.name} width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="truncate text-xs text-muted">{user.subtitle}</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-4" aria-label="Dashboard">
        {nav.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm transition",
                active ? "bg-ink text-white" : "text-ink-soft hover:bg-white",
              )}
            >
              <item.icon className={cn("h-[18px] w-[18px]", active ? "text-brand" : "text-muted")} />
              <span className="flex-1">{item.label}</span>
              {!!item.badge && (
                <span className={cn("grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[10px] font-semibold", active ? "bg-brand text-white" : "bg-brand-soft text-brand-dark")}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-1 border-t border-sand-dark p-4">
        <Link href={`/dashboard/${other}`} className="flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm text-ink-soft hover:bg-white">
          <ArrowLeftRight className="h-[18px] w-[18px] text-muted" /> Switch to {other} view
        </Link>
        <Link href="/" className="flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm text-ink-soft hover:bg-white">
          <Globe className="h-[18px] w-[18px] text-muted" /> Back to website
        </Link>
        {authUser && (
          <button
            onClick={() => {
              logout();
              toast("You have been signed out", "info");
              router.push("/");
            }}
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-sm text-ink-soft hover:bg-white"
          >
            <LogOut className="h-[18px] w-[18px] text-muted" /> Sign out
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[272px_1fr]">
      <aside className="sticky top-0 hidden h-screen bg-canvas lg:block">{sidebar}</aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-line bg-white/90 px-4 backdrop-blur lg:hidden">
        <Logo />
        <button onClick={() => setOpen(true)} aria-label="Open dashboard menu" className="grid h-10 w-10 place-items-center rounded-full border border-line">
          <Menu className="h-5 w-5" />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-ink/40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 w-[85%] max-w-xs bg-canvas lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="absolute right-4 top-5 grid h-9 w-9 place-items-center rounded-full bg-white">
                <X className="h-4 w-4" />
              </button>
              {sidebar}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">{children}</main>
    </div>
  );
}
