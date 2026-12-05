"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, MapPin, Quote, Search } from "lucide-react";
import { useStore } from "@/lib/store";
import { cn, formatPrice } from "@/lib/utils";

const tabs = ["All", "Apartment", "Studio", "Townhouse"] as const;

export function Hero() {
  const router = useRouter();
  const { properties } = useStore();
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  const featured = useMemo(() => properties.filter((p) => p.featured && p.status === "Active"), [properties]);
  const current = featured[index % Math.max(featured.length, 1)];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (tab !== "All") params.set("type", tab);
    router.push(`/apartments${params.toString() ? `?${params}` : ""}`);
  };

  return (
    <section className="px-3 pt-3 sm:px-4">
      <div className="relative overflow-hidden rounded-[32px] bg-sand sm:rounded-[44px]">
        <div className="container-x relative pb-6 pt-10 sm:pt-14 lg:pb-0">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-4xl text-[2.6rem] font-medium leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[5.4rem]"
          >
            Connecting you <span className="text-muted">to the</span>
            <br />
            <span className="text-muted">rental</span> you love
          </motion.h1>

          <div className="mt-8 grid items-end gap-8 lg:mt-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]">
            {/* Left column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:pb-14"
            >
              <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1 sm:gap-2" role="tablist" aria-label="Property type">
                {tabs.map((t) => (
                  <button
                    key={t}
                    role="tab"
                    aria-selected={tab === t}
                    onClick={() => setTab(t)}
                    className={cn(
                      "shrink-0 rounded-full px-4 py-1.5 text-sm transition",
                      tab === t ? "bg-white font-medium text-ink shadow-sm" : "text-ink-soft hover:bg-white/60",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <form onSubmit={submit} className="mt-4 flex items-center rounded-full bg-white p-1.5 pl-5 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.2)]">
                <MapPin className="h-4 w-4 shrink-0 text-muted" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="City, neighborhood or address"
                  aria-label="Search location"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-faint"
                />
                <button type="submit" aria-label="Search apartments" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white transition hover:bg-brand-dark">
                  <Search className="h-[18px] w-[18px]" />
                </button>
              </form>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted">
                Popular:
                {["Austin", "Miami", "Seattle", "San Francisco"].map((c) => (
                  <Link key={c} href={`/apartments?q=${encodeURIComponent(c)}`} className="underline-offset-4 hover:text-ink hover:underline">
                    {c}
                  </Link>
                ))}
              </div>

              <div className="relative mt-10 max-w-xs pl-8">
                <Quote className="absolute left-0 top-0 h-6 w-6 -scale-x-100 fill-white text-white" />
                <p className="text-sm leading-relaxed text-ink-soft">
                  “Finding a home should feel exciting, not exhausting. We connect you directly with landlords who care.”
                </p>
              </div>
            </motion.div>

            {/* Right column: image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative lg:-mt-24 lg:mb-8"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[16/11]">
                <AnimatePresence mode="popLayout">
                  {current && (
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className="absolute inset-0"
                    >
                      <Image src={current.images[0]} alt={current.title} fill priority sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>

              {current && (
                <div className="absolute bottom-3 right-3 w-[min(290px,calc(100%-1.5rem))] rounded-3xl bg-white p-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] sm:bottom-5 sm:right-5">
                  <Link href={`/apartments/${current.id}`} className="font-semibold hover:text-brand">
                    {current.title}
                  </Link>
                  <p className="mt-1 line-clamp-2 text-xs text-muted">
                    {current.neighborhood}, {current.city} · {current.bedrooms || "Studio"} {current.bedrooms ? "bedrooms" : ""}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="rounded-full bg-sand px-3 py-1.5 text-xs font-semibold">
                      {formatPrice(current.price)} / mo
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        aria-label="Previous featured property"
                        onClick={() => setIndex((i) => (i - 1 + featured.length) % featured.length)}
                        className="grid h-8 w-12 place-items-center rounded-full border border-line hover:bg-canvas"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        aria-label="Next featured property"
                        onClick={() => setIndex((i) => (i + 1) % featured.length)}
                        className="grid h-8 w-8 place-items-center rounded-full bg-brand text-white hover:bg-brand-dark"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
