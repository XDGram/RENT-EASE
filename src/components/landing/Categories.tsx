"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_IMAGES, PROPERTY_TYPES, TYPE_PLURALS } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Reveal } from "../Reveal";

export function Categories() {
  const { properties } = useStore();
  return (
    <section className="container-x py-20 lg:py-28">
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-brand">Property categories</p>
          <h2 className="mt-2 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
            A space for <span className="text-muted">every lifestyle</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm text-muted">From a self-contain near campus to a family duplex with a BQ or a penthouse on the Island.</p>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {PROPERTY_TYPES.map((t, i) => {
          const count = properties.filter((p) => p.type === t && p.status === "Active").length;
          return (
            <Reveal key={t} delay={(i % 3) * 0.06}>
              <Link
                href={`/apartments?type=${t}`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-[28px] bg-sand sm:aspect-[16/10]"
              >
                <Image src={CATEGORY_IMAGES[t]} alt={t} fill sizes="(max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-white sm:inset-x-6 sm:bottom-6">
                  <div>
                    <h3 className="text-lg font-medium sm:text-2xl">{TYPE_PLURALS[t]}</h3>
                    <p className="text-xs text-white/75 sm:text-sm">{count} available</p>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/20 backdrop-blur transition group-hover:bg-brand">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
