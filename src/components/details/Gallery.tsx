"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const go = (d: number) => setActive((i) => (i + d + images.length) % images.length);

  return (
    <>
      <div className="grid gap-3 lg:grid-cols-[1fr_200px]">
        <div className="group relative aspect-[16/10] overflow-hidden rounded-[28px] bg-sand">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <Image src={images[active]} alt={`${title} photo ${active + 1}`} fill priority sizes="(max-width:1024px) 100vw, 70vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          {images.length > 1 && (
            <>
              <button onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 opacity-100 shadow transition hover:bg-white lg:opacity-0 lg:group-hover:opacity-100">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={() => go(1)} aria-label="Next photo" className="absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 opacity-100 shadow transition hover:bg-white lg:opacity-0 lg:group-hover:opacity-100">
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
          <button onClick={() => setLightbox(true)} className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-medium shadow">
            <Images className="h-4 w-4" /> View all {images.length} photos
          </button>
          <span className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-3 py-1 text-xs text-white">
            {active + 1} / {images.length}
          </span>
        </div>
        <div className="no-scrollbar flex gap-3 overflow-x-auto lg:flex-col lg:overflow-visible">
          {images.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1}`}
              className={cn(
                "relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-2xl ring-offset-2 transition lg:w-full",
                i === active ? "ring-2 ring-brand" : "opacity-70 hover:opacity-100",
              )}
            >
              <Image src={src} alt="" fill sizes="200px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div className="fixed inset-0 z-[95] flex flex-col bg-black/95" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex items-center justify-between p-4 text-white">
              <span className="text-sm text-white/70">
                {title} · {active + 1} / {images.length}
              </span>
              <button onClick={() => setLightbox(false)} aria-label="Close gallery" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex-1">
              <Image src={images[active]} alt="" fill sizes="100vw" className="object-contain" />
              <button onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button onClick={() => go(1)} aria-label="Next photo" className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
