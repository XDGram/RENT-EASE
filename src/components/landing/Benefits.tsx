import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, Bell, CheckCircle2, Heart, MessageSquare, ShieldCheck, Users, Wrench } from "lucide-react";
import { img } from "@/lib/data";
import { Reveal } from "../Reveal";

const tenant = [
  { icon: ShieldCheck, text: "Verified landlords and honest, up-to-date listings" },
  { icon: Heart, text: "Save favourites and compare homes side by side" },
  { icon: MessageSquare, text: "Message landlords and book inspections instantly" },
  { icon: Wrench, text: "Report maintenance issues and track their progress" },
];

const landlord = [
  { icon: Users, text: "Reach thousands of qualified, verified renters" },
  { icon: CheckCircle2, text: "Review applications and approve in one click" },
  { icon: BarChart3, text: "Track occupancy and rental income at a glance" },
  { icon: Bell, text: "Stay on top of maintenance and tenant messages" },
];

export function Benefits() {
  return (
    <section id="landlords" className="container-x scroll-mt-24 space-y-6 py-20 lg:py-28">
      <Reveal className="mb-10 max-w-2xl">
        <p className="text-sm font-medium text-brand">Built for both sides</p>
        <h2 className="mt-2 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
          Renting made easy, <span className="text-muted">whichever side you&apos;re on</span>
        </h2>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col overflow-hidden rounded-[32px] bg-sand">
            <div className="relative h-56 sm:h-64">
              <Image src={img("photo-1522708323590-d24dbb6b0267", 1000)} alt="Bright living room" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              <span className="chip absolute left-5 top-5 bg-white text-ink">For tenants</span>
            </div>
            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <h3 className="text-2xl font-medium tracking-tight">Find a place that feels like home</h3>
              <ul className="mt-6 space-y-3.5">
                {tenant.map((b) => (
                  <li key={b.text} className="flex items-start gap-3 text-sm text-ink-soft">
                    <b.icon className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {b.text}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link href="/apartments" className="btn-dark">
                  Start searching <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex h-full flex-col overflow-hidden rounded-[32px] bg-ink text-white">
            <div className="relative h-56 sm:h-64">
              <Image src={img("photo-1545324418-cc1a3fa10c00", 1000)} alt="Apartment building" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover opacity-80" />
              <span className="chip absolute left-5 top-5 bg-brand text-white">For landlords</span>
            </div>
            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <h3 className="text-2xl font-medium tracking-tight">Fill vacancies with the right tenants</h3>
              <ul className="mt-6 space-y-3.5">
                {landlord.map((b) => (
                  <li key={b.text} className="flex items-start gap-3 text-sm text-white/75">
                    <b.icon className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {b.text}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <Link href="/dashboard/landlord/properties/new" className="btn-brand">
                  List your property <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/dashboard/landlord" className="btn border border-white/20 text-white hover:bg-white/10">
                  View landlord dashboard
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
