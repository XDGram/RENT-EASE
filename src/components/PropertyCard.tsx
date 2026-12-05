"use client";

import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, MapPin, Maximize2, Star } from "lucide-react";
import type { Property } from "@/lib/types";
import { bedLabel, cn, formatPrice, isNew } from "@/lib/utils";
import { SaveButton } from "./SaveButton";

export function PropertyCard({ property, className, priority }: { property: Property; className?: string; priority?: boolean }) {
  const p = property;
  return (
    <Link
      href={`/apartments/${p.id}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-[28px] border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.25)]",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={p.images[0]}
          alt={p.title}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {p.featured && <span className="chip bg-ink/85 text-white backdrop-blur">Featured</span>}
          {isNew(p.listedAt) && <span className="chip bg-brand text-white">New</span>}
          {p.status === "Rented" && <span className="chip bg-white text-ink">Rented</span>}
        </div>
        <SaveButton id={p.id} className="absolute right-3 top-3" />
        <div className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold shadow-sm backdrop-blur">
          {formatPrice(p.price)}
          <span className="font-normal text-muted"> /mo</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold leading-snug tracking-tight">{p.title}</h3>
          {p.reviews > 0 && (
            <span className="flex shrink-0 items-center gap-1 text-sm">
              <Star className="h-3.5 w-3.5 fill-brand text-brand" />
              {p.rating.toFixed(1)}
            </span>
          )}
        </div>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted">
          <MapPin className="h-3.5 w-3.5" /> {p.neighborhood}, {p.city}
        </p>
        <div className="mt-4 flex items-center gap-4 border-t border-line pt-4 text-sm text-ink-soft">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-muted" /> {bedLabel(p.bedrooms)}
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-muted" /> {p.bathrooms} bath
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize2 className="h-3.5 w-3.5 text-muted" /> {p.area.toLocaleString()} ft²
          </span>
        </div>
      </div>
    </Link>
  );
}
