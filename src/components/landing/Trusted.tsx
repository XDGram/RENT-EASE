import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Compass, FileCheck2 } from "lucide-react";
import { AVATARS } from "@/lib/data";
import { Reveal } from "../Reveal";

const features = [
  {
    icon: Compass,
    title: ["Explore", "great neighborhoods"],
    body: "Photo galleries, amenities and local insight for thousands of rentals across the city.",
    href: "/apartments",
  },
  {
    icon: BadgeCheck,
    title: ["Rent from", "verified landlords"],
    body: "Every landlord profile is reviewed, with ratings and response times shown up front.",
    href: "/apartments?sort=rating",
  },
  {
    icon: FileCheck2,
    title: ["Apply and pay", "all in one place"],
    body: "Submit applications, book inspections and track rent from a single dashboard.",
    href: "/dashboard/tenant",
  },
];

export function Trusted() {
  return (
    <section className="container-x grid gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
      <Reveal className="flex flex-col justify-between">
        <div>
          <h2 className="text-4xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-5xl">
            Trusted by
            <br />
            <span className="text-muted">250K renters</span> &amp; landlords
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
            RentEase connects you directly with the person who knows the home best — the landlord. No middlemen, no hidden
            fees, just honest listings.
          </p>
        </div>
        <div className="mt-12">
          <div className="flex -space-x-3">
            {[AVATARS.m1, AVATARS.f2, AVATARS.m3, AVATARS.f4, AVATARS.m4].map((a, i) => (
              <Image key={i} src={a} alt="" width={44} height={44} className="h-11 w-11 rounded-full border-2 border-white object-cover" />
            ))}
          </div>
          <dl className="mt-6 grid max-w-md grid-cols-3 gap-6">
            {[
              ["250K", "Happy renters"],
              ["18K", "Verified landlords"],
              ["4.9", "Average rating"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="text-2xl font-semibold tracking-tight">{v}</dt>
                <dd className="mt-0.5 text-xs text-muted">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

      <div className="relative space-y-5 lg:border-l lg:border-line lg:pl-12">
        <span className="absolute -left-px top-0 hidden h-28 w-[3px] rounded-full bg-ink lg:block" />
        {features.map((f, i) => (
          <Reveal key={f.title[0]} delay={i * 0.08}>
            <Link href={f.href} className="group block rounded-[28px] border border-line p-6 transition hover:border-ink/20 hover:shadow-[0_20px_40px_-25px_rgba(0,0,0,0.3)]">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white shadow-[0_6px_16px_-6px_rgba(245,166,35,0.8)]">
                  <f.icon className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-medium leading-snug">
                    {f.title[0]}
                    <br />
                    {f.title[1]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
                </div>
                <span className="grid h-9 w-14 shrink-0 place-items-center self-end rounded-full border border-line transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
