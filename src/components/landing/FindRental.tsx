"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, BedDouble, Building2, Banknote, MapPin, Search } from "lucide-react";
import { useStore } from "@/lib/store";
import { CITIES, PROPERTY_TYPES } from "@/lib/data";
import { formatNairaShort } from "@/lib/utils";
import { PropertyCard } from "../PropertyCard";
import { Reveal } from "../Reveal";

function PillSelect({
  icon: Icon,
  label,
  value,
  onChange,
  options,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="relative flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm shadow-sm">
      <Icon className="h-4 w-4 shrink-0 text-muted" />
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full cursor-pointer appearance-none bg-transparent pr-5 outline-none"
      >
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <svg className="pointer-events-none absolute right-4 h-3 w-3 text-muted" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="m3 4.5 3 3 3-3" />
      </svg>
    </label>
  );
}

export function FindRental() {
  const router = useRouter();
  const { properties } = useStore();
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [beds, setBeds] = useState("");
  const [max, setMax] = useState("");

  const featured = properties.filter((p) => p.featured && p.status === "Active").slice(0, 6);

  const search = () => {
    const params = new URLSearchParams();
    if (city) params.set("q", city);
    if (type) params.set("type", type);
    if (beds) params.set("beds", beds);
    if (max) params.set("max", max);
    router.push(`/apartments?${params}`);
  };

  return (
    <section className="px-3 sm:px-4">
      <div className="relative rounded-[32px] bg-sand pb-16 pt-14 sm:rounded-[44px] sm:pt-20">
        {/* notch, echoing the reference's tab shape */}
        <div className="absolute -top-6 left-1/2 hidden h-12 w-[42%] -translate-x-1/2 rounded-t-[28px] bg-sand md:block" />
        <div className="container-x relative">
          <Reveal className="text-center">
            <h2 className="text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
              Find your <span className="text-muted">next home</span>
            </h2>
            <p className="mt-3 text-sm text-muted">Hand-picked homes from verified landlords across Lagos, Abuja, Port Harcourt and Ibadan.</p>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto mt-10 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
            <PillSelect icon={MapPin} label="Location" value={city} onChange={setCity} options={CITIES.map((c) => ({ value: c, label: c }))} />
            <PillSelect icon={Building2} label="Property type" value={type} onChange={setType} options={PROPERTY_TYPES.map((t) => ({ value: t, label: t }))} />
            <PillSelect
              icon={BedDouble}
              label="Bedrooms"
              value={beds}
              onChange={setBeds}
              options={[
                { value: "0", label: "Self-contain" },
                { value: "1", label: "1+ bedroom" },
                { value: "2", label: "2+ bedrooms" },
                { value: "3", label: "3+ bedrooms" },
                { value: "4", label: "4+ bedrooms" },
              ]}
            />
            <PillSelect
              icon={Banknote}
              label="Max rent / year"
              value={max}
              onChange={setMax}
              options={[1000000, 3000000, 5000000, 10000000, 30000000].map((v) => ({ value: String(v), label: `Up to ${formatNairaShort(v)}` }))}
            />
            <button onClick={search} className="btn-dark h-full min-h-12 px-7 sm:col-span-2 lg:col-span-1">
              <Search className="h-4 w-4" /> Search
            </button>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 0.08}>
                <PropertyCard property={p} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link href="/apartments" className="btn-ghost px-6">
              Browse all homes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
