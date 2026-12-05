"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const links = [
  { href: "/apartments", label: "Rent" },
  { href: "/apartments?sort=newest", label: "New listings" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#landlords", label: "For landlords" },
];

export function Navbar({ transparent = false }: { transparent?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, toast } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const dashboardHref = user?.role === "landlord" ? "/dashboard/landlord" : "/dashboard/tenant";
  const handleLogout = () => {
    logout();
    toast("You have been signed out", "info");
    router.push("/");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        transparent && !scrolled ? "bg-transparent" : "border-b border-line/70 bg-white/85 backdrop-blur-xl",
      )}
    >
      <nav className="container-x flex h-[72px] items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Logo />
          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className={cn(
                    "text-sm text-ink-soft transition hover:text-ink",
                    pathname === l.href && "font-medium text-ink",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/dashboard/landlord/properties/new" className="px-3 text-sm text-ink-soft hover:text-ink">
            List a property
          </Link>
          {user ? (
            <>
              <Link href={dashboardHref} className="btn-ghost">
                <LayoutDashboard className="h-4 w-4" /> Dashboard
              </Link>
              <button onClick={handleLogout} className="btn-dark" aria-label="Sign out">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="px-3 text-sm text-ink-soft hover:text-ink">
                Log in
              </Link>
              <Link href="/register" className="btn-dark">
                Join RentEase
              </Link>
            </>
          )}
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line bg-white lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              {links.map((l) => (
                <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-ink-soft hover:bg-canvas">
                  {l.label}
                </Link>
              ))}
              <Link href="/dashboard/landlord/properties/new" onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-ink-soft hover:bg-canvas">
                List a property
              </Link>
              <Link href="/dashboard/tenant" onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-ink-soft hover:bg-canvas">
                Tenant dashboard
              </Link>
              <Link href="/dashboard/landlord" onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-ink-soft hover:bg-canvas">
                Landlord dashboard
              </Link>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {user ? (
                  <>
                    <Link href={dashboardHref} className="btn-ghost">Dashboard</Link>
                    <button onClick={handleLogout} className="btn-dark">Sign out</button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="btn-ghost">Log in</Link>
                    <Link href="/register" className="btn-dark">Join</Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
