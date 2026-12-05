"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft, Bath, BadgeCheck, BedDouble, CalendarCheck, CalendarDays, Clock, FileText, Home, Mail,
  MapPin, Maximize2, MessageSquare, Phone, Share2, Star,
} from "lucide-react";
import { useStore, getLandlord } from "@/lib/store";
import { bedLabel, formatDate, formatPrice } from "@/lib/utils";
import { Gallery } from "./Gallery";
import { amenityIcon } from "./amenityIcons";
import { ApplyModal, ContactModal, InspectionModal } from "./Actions";
import { SaveButton } from "../SaveButton";
import { PropertyCard } from "../PropertyCard";
import { EmptyState } from "../EmptyState";

export function PropertyDetails({ id }: { id: string }) {
  const { getProperty, properties, hydrated, hasApplied, inspections, toast } = useStore();
  const [modal, setModal] = useState<null | "contact" | "inspect" | "apply">(null);
  const property = getProperty(id);

  if (!property) {
    if (!hydrated) return <div className="container-x py-32 text-center text-muted">Loading apartment…</div>;
    return (
      <div className="container-x py-20">
        <EmptyState
          icon={Home}
          title="Property not found"
          description="This listing may have been removed or is no longer available."
          action={<Link href="/apartments" className="btn-dark">Browse apartments</Link>}
        />
      </div>
    );
  }

  const landlord = getLandlord(property.landlordId);
  const applied = hasApplied(property.id);
  const inspection = inspections.find((i) => i.propertyId === property.id);
  const similar = properties
    .filter((p) => p.id !== property.id && p.status === "Active" && (p.city === property.city || p.type === property.type))
    .slice(0, 3);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast("Link copied to clipboard");
    } catch {
      toast("Couldn't copy the link", "info");
    }
  };

  const fee = Math.round(property.price * 0.1);
  const costs: [string, number][] = [
    ["Annual rent", property.price],
    ["Caution fee (refundable, 10%)", fee],
    ["Agency fee (10%)", fee],
    ["Legal / agreement fee (10%)", fee],
    ...(property.serviceCharge ? ([["Service charge (per year)", property.serviceCharge]] as [string, number][]) : []),
  ];

  const facts = [
    { icon: BedDouble, label: "Bedrooms", value: property.bedrooms === 0 ? "Self-con" : property.bedrooms },
    { icon: Bath, label: "Bathrooms", value: property.bathrooms },
    { icon: Maximize2, label: "Area", value: `${property.area.toLocaleString()} m²` },
    { icon: Home, label: "Type", value: property.type },
  ];

  return (
    <div className="container-x pt-6">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/apartments" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> Back to apartments
        </Link>
        <div className="flex gap-2">
          <button onClick={share} className="btn-ghost px-4">
            <Share2 className="h-4 w-4" /> <span className="hidden sm:inline">Share</span>
          </button>
          <SaveButton id={property.id} withLabel className="px-4" />
        </div>
      </div>

      <Gallery key={property.id} images={property.images} title={property.title} />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip bg-sand text-ink-soft">{property.type}</span>
            {property.featured && <span className="chip bg-ink text-white">Featured</span>}
            {property.status === "Rented" && <span className="chip bg-brand-soft text-brand-dark">Currently rented</span>}
          </div>
          <h1 className="mt-3 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{property.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {property.address}</span>
            {property.reviews > 0 && (
              <span className="flex items-center gap-1 text-ink">
                <Star className="h-4 w-4 fill-brand text-brand" /> {property.rating.toFixed(1)}
                <span className="text-muted">({property.reviews} reviews)</span>
              </span>
            )}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="rounded-3xl bg-canvas p-5">
                <f.icon className="h-5 w-5 text-brand" />
                <p className="mt-3 text-lg font-semibold">{f.value}</p>
                <p className="text-xs text-muted">{f.label}</p>
              </div>
            ))}
          </div>

          <section className="mt-10">
            <h2 className="text-xl font-medium tracking-tight">About this home</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{property.description}</p>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-medium tracking-tight">Amenities</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {property.amenities.map((a) => {
                const Icon = amenityIcon(a);
                return (
                  <div key={a} className="flex items-center gap-3 rounded-2xl border border-line px-4 py-3 text-sm">
                    <Icon className="h-4 w-4 text-brand" /> {a}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mt-10 rounded-[28px] bg-canvas p-6 sm:p-8">
            <h2 className="text-xl font-medium tracking-tight">Move-in cost breakdown</h2>
            <p className="mt-1 text-sm text-muted">Rent is paid yearly in advance. Listed {formatDate(property.listedAt)} · minimum lease 1 year.</p>
            <dl className="mt-5 divide-y divide-line text-sm">
              {costs.map(([label, value]) => (
                <div key={label} className="flex items-center justify-between py-2.5">
                  <dt className="text-ink-soft">{label}</dt>
                  <dd className="font-medium">{formatPrice(value)}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between pt-3 text-base">
                <dt className="font-semibold">Total to move in</dt>
                <dd className="font-semibold">{formatPrice(costs.reduce((t, [, v]) => t + v, 0))}</dd>
              </div>
            </dl>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[28px] border border-line p-6 shadow-[0_24px_50px_-30px_rgba(0,0,0,0.25)]">
            <p className="text-3xl font-semibold tracking-tight">
              {formatPrice(property.price)}
              <span className="text-base font-normal text-muted"> / year</span>
            </p>
            <p className="mt-1 text-sm text-muted">
              {bedLabel(property.bedrooms)} · {property.bathrooms} bath · {property.neighborhood}
            </p>
            {!!property.serviceCharge && (
              <p className="mt-2 text-xs text-muted">+ {formatPrice(property.serviceCharge)} service charge / year</p>
            )}

            <div className="mt-6 grid gap-2.5">
              {applied ? (
                <Link href="/dashboard/tenant/applications" className="btn-ghost w-full">
                  <FileText className="h-4 w-4" /> Application submitted — view status
                </Link>
              ) : (
                <button onClick={() => setModal("apply")} disabled={property.status !== "Active"} className="btn-dark w-full">
                  <FileText className="h-4 w-4" /> {property.status === "Active" ? "Apply now" : "Not accepting applications"}
                </button>
              )}
              <button onClick={() => setModal("inspect")} className="btn-brand w-full">
                <CalendarCheck className="h-4 w-4" /> Request inspection
              </button>
              <button onClick={() => setModal("contact")} className="btn-ghost w-full">
                <MessageSquare className="h-4 w-4" /> Contact landlord
              </button>
            </div>
            {inspection && (
              <p className="mt-4 flex items-center gap-2 rounded-2xl bg-brand-soft px-4 py-3 text-xs text-brand-dark">
                <CalendarDays className="h-4 w-4" /> Inspection requested for {formatDate(inspection.date)} at {inspection.time}
              </p>
            )}
          </div>

          <div className="mt-4 rounded-[28px] bg-sand p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Listed by</p>
            <div className="mt-4 flex items-center gap-3">
              <Image src={landlord.avatar} alt={landlord.name} width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
              <div>
                <p className="flex items-center gap-1.5 font-semibold">
                  {landlord.name}
                  {landlord.verified && <BadgeCheck className="h-4 w-4 text-brand" aria-label="Verified landlord" />}
                </p>
                <p className="flex items-center gap-1 text-xs text-muted">
                  <Star className="h-3 w-3 fill-brand text-brand" /> {landlord.rating} · Landlord since {landlord.joined}
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-2.5 text-sm text-ink-soft">
              <li className="flex items-center gap-2.5"><Clock className="h-4 w-4 text-muted" /> Responds {landlord.responseTime}</li>
              <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-muted" /> {landlord.phone}</li>
              <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-muted" /> <span className="truncate">{landlord.email}</span></li>
            </ul>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
            Similar <span className="text-muted">apartments</span>
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}

      <ContactModal open={modal === "contact"} onClose={() => setModal(null)} property={property} landlordName={landlord.name} />
      <InspectionModal open={modal === "inspect"} onClose={() => setModal(null)} property={property} />
      <ApplyModal open={modal === "apply"} onClose={() => setModal(null)} property={property} />
    </div>
  );
}
