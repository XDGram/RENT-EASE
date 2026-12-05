"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { MapPin, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { ALL_AMENITIES, CITIES, PROPERTY_TYPES } from "@/lib/data";
import { cn, formatNairaShort, isNew } from "@/lib/utils";
import { PropertyCard } from "../PropertyCard";
import { EmptyState } from "../EmptyState";
import { Modal } from "../Modal";

type Filters = {
  q: string;
  type: string;
  beds: string;
  min: string;
  max: string;
  sort: string;
  view: string;
  amenities: string[];
};

const SORTS = [
  { value: "featured", label: "Featured first" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

const VIEWS = [
  { value: "all", label: "All apartments" },
  { value: "featured", label: "Featured" },
  { value: "recent", label: "Recently added" },
];

const BEDS = [
  { value: "", label: "Any" },
  { value: "0", label: "Self-con" },
  { value: "1", label: "1+" },
  { value: "2", label: "2+" },
  { value: "3", label: "3+" },
  { value: "4", label: "4+" },
];

function readFilters(sp: URLSearchParams): Filters {
  return {
    q: sp.get("q") ?? "",
    type: sp.get("type") ?? "",
    beds: sp.get("beds") ?? "",
    min: sp.get("min") ?? "",
    max: sp.get("max") ?? "",
    sort: sp.get("sort") ?? "featured",
    view: sp.get("view") ?? "all",
    amenities: sp.get("amenities")?.split(",").filter(Boolean) ?? [],
  };
}

export function Marketplace() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { properties, hydrated } = useStore();
  const [filters, setFilters] = useState<Filters>(() => readFilters(new URLSearchParams(sp.toString())));
  const [queryInput, setQueryInput] = useState(filters.q);
  const [loading, setLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Keep local state in sync if the URL changes (e.g. navbar links)
  useEffect(() => {
    const next = readFilters(new URLSearchParams(sp.toString()));
    setFilters(next);
    setQueryInput(next.q);
  }, [sp]);

  // Short simulated loading state whenever filters change
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(t);
  }, [filters]);

  const update = (patch: Partial<Filters>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    const params = new URLSearchParams();
    if (next.q) params.set("q", next.q);
    if (next.type) params.set("type", next.type);
    if (next.beds) params.set("beds", next.beds);
    if (next.min) params.set("min", next.min);
    if (next.max) params.set("max", next.max);
    if (next.sort !== "featured") params.set("sort", next.sort);
    if (next.view !== "all") params.set("view", next.view);
    if (next.amenities.length) params.set("amenities", next.amenities.join(","));
    router.replace(`${pathname}${params.toString() ? `?${params}` : ""}`, { scroll: false });
  };

  const reset = () => {
    setQueryInput("");
    update({ q: "", type: "", beds: "", min: "", max: "", sort: "featured", view: "all", amenities: [] });
  };

  const results = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    const list = properties.filter((p) => {
      if (p.status !== "Active") return false;
      if (q && ![p.title, p.neighborhood, p.city, p.address].some((s) => s.toLowerCase().includes(q))) return false;
      if (filters.type && p.type !== filters.type) return false;
      if (filters.beds === "0" && p.bedrooms !== 0) return false;
      if (filters.beds && filters.beds !== "0" && p.bedrooms < Number(filters.beds)) return false;
      if (filters.min && p.price < Number(filters.min)) return false;
      if (filters.max && p.price > Number(filters.max)) return false;
      if (filters.view === "featured" && !p.featured) return false;
      if (filters.view === "recent" && !isNew(p.listedAt)) return false;
      if (filters.amenities.length && !filters.amenities.every((a) => p.amenities.includes(a))) return false;
      return true;
    });
    const sorted = [...list];
    switch (filters.sort) {
      case "newest":
        sorted.sort((a, b) => +new Date(b.listedAt) - +new Date(a.listedAt));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || +new Date(b.listedAt) - +new Date(a.listedAt));
    }
    return sorted;
  }, [properties, filters]);

  const activeChips = [
    filters.q && { key: "q", label: `“${filters.q}”`, clear: () => (setQueryInput(""), update({ q: "" })) },
    filters.type && { key: "type", label: filters.type, clear: () => update({ type: "" }) },
    filters.beds && { key: "beds", label: filters.beds === "0" ? "Self-contain" : `${filters.beds}+ beds`, clear: () => update({ beds: "" }) },
    filters.min && { key: "min", label: `Min ${formatNairaShort(Number(filters.min))}`, clear: () => update({ min: "" }) },
    filters.max && { key: "max", label: `Max ${formatNairaShort(Number(filters.max))}`, clear: () => update({ max: "" }) },
    ...filters.amenities.map((a) => ({ key: a, label: a, clear: () => update({ amenities: filters.amenities.filter((x) => x !== a) }) })),
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[];

  const filterPanel = (
    <div className="space-y-7">
      <div>
        <p className="label">City</p>
        <div className="flex flex-wrap gap-2">
          {CITIES.map((c) => (
            <button
              key={c}
              onClick={() => {
                const next = filters.q === c ? "" : c;
                setQueryInput(next);
                update({ q: next });
              }}
              className={cn("chip border py-1.5", filters.q === c ? "border-ink bg-ink text-white" : "border-line hover:border-ink/30")}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="label">Property type</p>
        <div className="flex flex-wrap gap-2">
          {["", ...PROPERTY_TYPES].map((t) => (
            <button
              key={t || "any"}
              onClick={() => update({ type: t })}
              className={cn("chip border py-1.5", filters.type === t ? "border-ink bg-ink text-white" : "border-line hover:border-ink/30")}
            >
              {t || "Any"}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="label">Bedrooms</p>
        <div className="grid grid-cols-6 overflow-hidden rounded-full border border-line">
          {BEDS.map((b) => (
            <button
              key={b.label}
              onClick={() => update({ beds: b.value })}
              className={cn("py-2 text-xs font-medium transition", filters.beds === b.value ? "bg-ink text-white" : "hover:bg-canvas")}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="label">Annual rent (₦)</p>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            inputMode="numeric"
            placeholder="Min"
            value={filters.min}
            onChange={(e) => update({ min: e.target.value })}
            className="input rounded-full py-2.5"
            aria-label="Minimum price"
          />
          <input
            type="number"
            min={0}
            inputMode="numeric"
            placeholder="Max"
            value={filters.max}
            onChange={(e) => update({ max: e.target.value })}
            className="input rounded-full py-2.5"
            aria-label="Maximum price"
          />
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[1000000, 5000000, 15000000].map((v) => (
            <button key={v} onClick={() => update({ min: "", max: String(v) })} className="chip bg-canvas text-ink-soft hover:bg-sand">
              Under {formatNairaShort(v)}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="label">Amenities</p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
          {ALL_AMENITIES.slice(0, 10).map((a) => {
            const checked = filters.amenities.includes(a);
            return (
              <label key={a} className="flex cursor-pointer items-center gap-2 text-sm text-ink-soft">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => update({ amenities: checked ? filters.amenities.filter((x) => x !== a) : [...filters.amenities, a] })}
                  className="h-4 w-4 rounded accent-[#f5a623]"
                />
                {a}
              </label>
            );
          })}
        </div>
      </div>
      <button onClick={reset} className="btn-ghost w-full">
        Reset all filters
      </button>
    </div>
  );

  const showSkeleton = loading || !hydrated;

  return (
    <>
      <section className="px-3 pt-3 sm:px-4">
        <div className="rounded-[32px] bg-sand py-12 sm:rounded-[44px] sm:py-16">
          <div className="container-x">
            <p className="text-sm text-muted">Marketplace</p>
            <h1 className="mt-1 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
              Homes <span className="text-muted">for rent</span>
            </h1>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                update({ q: queryInput.trim() });
              }}
              className="mt-8 flex max-w-2xl items-center rounded-full bg-white p-1.5 pl-5 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.2)]"
            >
              <MapPin className="h-4 w-4 shrink-0 text-muted" />
              <input
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="Search by city, area or address — e.g. Lekki, Wuse 2"
                aria-label="Search by location"
                className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-faint"
              />
              {queryInput && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setQueryInput("");
                    update({ q: "" });
                  }}
                  className="mr-1 grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-canvas"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button type="submit" className="btn-brand">
                <Search className="h-4 w-4" /> <span className="hidden sm:inline">Search</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="container-x mt-10 grid gap-10 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <h2 className="mb-6 flex items-center gap-2 font-semibold">
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </h2>
            {filterPanel}
          </div>
        </aside>

        <div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
              {VIEWS.map((v) => (
                <button
                  key={v.value}
                  onClick={() => update({ view: v.value })}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2 text-sm transition",
                    filters.view === v.value ? "bg-ink text-white" : "bg-canvas text-ink-soft hover:bg-sand",
                  )}
                >
                  {v.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setMobileOpen(true)} className="btn-ghost lg:hidden">
                <SlidersHorizontal className="h-4 w-4" /> Filters
                {activeChips.length > 0 && (
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-brand text-[10px] text-white">{activeChips.length}</span>
                )}
              </button>
              <label className="sr-only" htmlFor="sort">
                Sort by
              </label>
              <select
                id="sort"
                value={filters.sort}
                onChange={(e) => update({ sort: e.target.value })}
                className="input w-auto cursor-pointer rounded-full py-2.5"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <p className="mr-2 text-sm text-muted" aria-live="polite">
              {showSkeleton ? "Searching…" : `${results.length} ${results.length === 1 ? "apartment" : "apartments"} found`}
            </p>
            {activeChips.map((c) => (
              <button key={c.key} onClick={c.clear} className="chip bg-brand-soft text-brand-dark hover:bg-brand/20">
                {c.label} <X className="h-3 w-3" />
              </button>
            ))}
            {activeChips.length > 0 && (
              <button onClick={reset} className="text-xs text-muted underline underline-offset-4 hover:text-ink">
                Clear all
              </button>
            )}
          </div>

          <div className="mt-6">
            {showSkeleton ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="animate-pulse overflow-hidden rounded-[28px] border border-line">
                    <div className="aspect-[4/3] bg-sand" />
                    <div className="space-y-3 p-5">
                      <div className="h-4 w-2/3 rounded-full bg-sand" />
                      <div className="h-3 w-1/2 rounded-full bg-sand" />
                      <div className="h-3 w-full rounded-full bg-canvas" />
                    </div>
                  </div>
                ))}
              </div>
            ) : results.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title="No apartments match your search"
                description="Try a different location, widening your price range or removing a few filters."
                action={
                  <button onClick={reset} className="btn-dark">
                    Reset filters
                  </button>
                }
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((p, i) => (
                  <PropertyCard key={p.id} property={p} priority={i < 3} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Modal open={mobileOpen} onClose={() => setMobileOpen(false)} title="Filters">
        {filterPanel}
        <button onClick={() => setMobileOpen(false)} className="btn-dark mt-3 w-full">
          Show {results.length} apartments
        </button>
      </Modal>
    </>
  );
}
