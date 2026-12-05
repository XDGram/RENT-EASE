import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";

const cols = [
  {
    title: "Renters",
    links: [
      { label: "Browse apartments", href: "/apartments" },
      { label: "New listings", href: "/apartments?sort=newest" },
      { label: "Saved apartments", href: "/dashboard/tenant/saved" },
      { label: "Tenant dashboard", href: "/dashboard/tenant" },
    ],
  },
  {
    title: "Landlords",
    links: [
      { label: "List a property", href: "/dashboard/landlord/properties/new" },
      { label: "Manage listings", href: "/dashboard/landlord/properties" },
      { label: "Applications", href: "/dashboard/landlord/applications" },
      { label: "Landlord dashboard", href: "/dashboard/landlord" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "Log in", href: "/login" },
      { label: "Create account", href: "/register" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            RentEase connects people looking for a place to live with landlords who care about their homes — simple search,
            transparent applications and stress-free management.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-white/70">
            <li className="flex items-center gap-2.5"><MapPin className="h-4 w-4 text-brand" /> 14 Admiralty Way, Lekki Phase 1, Lagos</li>
            <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-brand" /> +234 700 555 0199</li>
            <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-brand" /> hello@rentease.demo</li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold">{c.title}</h4>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-white/60 transition hover:text-brand">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} RentEase. Frontend demonstration — all listings are fictional.</p>
          <p>Made for renters and landlords.</p>
        </div>
      </div>
    </footer>
  );
}
