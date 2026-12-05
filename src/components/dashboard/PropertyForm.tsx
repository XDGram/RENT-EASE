"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, ImagePlus, Loader2, X } from "lucide-react";
import { ALL_AMENITIES, CITIES, PROPERTY_TYPES, img } from "@/lib/data";
import { useStore } from "@/lib/store";
import type { ListingStatus, Property, PropertyType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Panel } from "./ui";

/** Curated photo library standing in for real uploads in this frontend-only demo. */
const PHOTO_LIBRARY = [
  "photo-1600585154340-be6161a56a0c",
  "photo-1600607687939-ce8a6c25118c",
  "photo-1502672260266-1c1ef2d93688",
  "photo-1522708323590-d24dbb6b0267",
  "photo-1556909114-f6e7ad7d3136",
  "photo-1505691938895-1758d7feb511",
  "photo-1560448204-e02f11c3d0e2",
  "photo-1545324418-cc1a3fa10c00",
  "photo-1616594039964-ae9021a400a0",
  "photo-1631049307264-da0ec9d70304",
  "photo-1570129477492-45c003edd2be",
  "photo-1600566753190-17f0baa2a6c3",
].map((id) => img(id));

type FormState = {
  title: string;
  type: PropertyType;
  city: string;
  neighborhood: string;
  address: string;
  price: string;
  bedrooms: string;
  bathrooms: string;
  area: string;
  description: string;
  amenities: string[];
  images: string[];
  status: ListingStatus;
  featured: boolean;
};

const toForm = (p?: Property): FormState => ({
  title: p?.title ?? "",
  type: p?.type ?? "Apartment",
  city: p?.city ?? CITIES[0],
  neighborhood: p?.neighborhood ?? "",
  address: p?.address ?? "",
  price: p ? String(p.price) : "",
  bedrooms: p ? String(p.bedrooms) : "1",
  bathrooms: p ? String(p.bathrooms) : "1",
  area: p ? String(p.area) : "",
  description: p?.description ?? "",
  amenities: p?.amenities ?? ["Wi-Fi"],
  images: p?.images ?? [],
  status: p?.status ?? "Active",
  featured: p?.featured ?? false,
});

export function PropertyForm({ property }: { property?: Property }) {
  const router = useRouter();
  const { addProperty, updateProperty, toast } = useStore();
  const [form, setForm] = useState<FormState>(() => toForm(property));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [step, setStep] = useState(0);
  const editing = !!property;

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm((f) => ({ ...f, [k]: v }));
  const input = (k: "title" | "neighborhood" | "address" | "price" | "area") => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => set(k, e.target.value),
  });

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.title.trim().length < 4) e.title = "Add a descriptive title (4+ characters)";
    if (!form.neighborhood.trim()) e.neighborhood = "Neighborhood is required";
    if (form.address.trim().length < 6) e.address = "Enter the full street address";
    if (!form.price || Number(form.price) < 100) e.price = "Enter a monthly rent of at least $100";
    if (!form.area || Number(form.area) < 100) e.area = "Enter the floor area in ft²";
    if (form.description.trim().length < 40) e.description = "Write at least 40 characters so renters know what to expect";
    if (form.images.length === 0) e.images = "Select at least one photo";
    setErrors(e);
    return e;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) {
      const photoOnly = Object.keys(e).every((k) => k === "images");
      setStep(photoOnly ? 1 : 0);
      toast("Please fix the highlighted fields", "info");
      return;
    }
    setSaving(true);
    const data = {
      title: form.title.trim(),
      type: form.type,
      city: form.city,
      neighborhood: form.neighborhood.trim(),
      address: form.address.trim(),
      price: Number(form.price),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      area: Number(form.area),
      description: form.description.trim(),
      amenities: form.amenities,
      images: form.images,
      status: form.status,
      featured: form.featured,
    };
    setTimeout(() => {
      if (editing) {
        updateProperty(property.id, data);
        toast("Listing updated");
      } else {
        addProperty(data);
        toast(form.status === "Active" ? "Listing published — it's now live in the marketplace" : "Listing saved as draft");
      }
      router.push("/dashboard/landlord/properties");
    }, 900);
  };

  const err = (k: string) => errors[k] && <p className="mt-1 text-xs text-red-500">{errors[k]}</p>;
  const steps = ["Details", "Photos & amenities"];

  return (
    <form onSubmit={submit} noValidate className="grid gap-6 xl:grid-cols-[1fr_320px]">
      <div className="space-y-6">
        <div className="flex gap-2">
          {steps.map((s, i) => (
            <button type="button" key={s} onClick={() => setStep(i)} className={cn("flex items-center gap-2 rounded-full px-4 py-2 text-sm transition", step === i ? "bg-ink text-white" : "bg-canvas text-ink-soft hover:bg-sand")}>
              <span className={cn("grid h-5 w-5 place-items-center rounded-full text-[11px]", step === i ? "bg-brand text-white" : "bg-white")}>{i + 1}</span>
              {s}
            </button>
          ))}
        </div>

        {step === 0 && (
          <>
            <Panel title="Basic information">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="pf-title">Listing title</label>
                  <input id="pf-title" placeholder="e.g. Bright 2-bed loft with skyline views" className="input" {...input("title")} />
                  {err("title")}
                </div>
                <div>
                  <label className="label" htmlFor="pf-type">Property type</label>
                  <select id="pf-type" value={form.type} onChange={(e) => set("type", e.target.value as PropertyType)} className="input">
                    {PROPERTY_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor="pf-price">Monthly rent (USD)</label>
                  <input id="pf-price" type="number" min={0} placeholder="2500" className="input" {...input("price")} />
                  {err("price")}
                </div>
                <div>
                  <label className="label" htmlFor="pf-city">City</label>
                  <select id="pf-city" value={form.city} onChange={(e) => set("city", e.target.value)} className="input">
                    {CITIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor="pf-nb">Neighborhood</label>
                  <input id="pf-nb" placeholder="e.g. Downtown" className="input" {...input("neighborhood")} />
                  {err("neighborhood")}
                </div>
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="pf-addr">Street address</label>
                  <input id="pf-addr" placeholder="123 Main St, Austin, TX" className="input" {...input("address")} />
                  {err("address")}
                </div>
              </div>
            </Panel>
            <Panel title="Size & layout">
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="label" htmlFor="pf-beds">Bedrooms</label>
                  <select id="pf-beds" value={form.bedrooms} onChange={(e) => set("bedrooms", e.target.value)} className="input">
                    {[0, 1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n === 0 ? "Studio" : n}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor="pf-baths">Bathrooms</label>
                  <select id="pf-baths" value={form.bathrooms} onChange={(e) => set("bathrooms", e.target.value)} className="input">
                    {[1, 1.5, 2, 2.5, 3, 3.5, 4].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor="pf-area">Area (ft²)</label>
                  <input id="pf-area" type="number" min={0} placeholder="950" className="input" {...input("area")} />
                  {err("area")}
                </div>
                <div className="sm:col-span-3">
                  <label className="label" htmlFor="pf-desc">Description</label>
                  <textarea id="pf-desc" rows={5} value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="Describe the space, light, finishes and neighborhood…" className="input resize-none" />
                  <div className="flex justify-between">
                    {err("description") ?? <span />}
                    <span className="mt-1 text-xs text-muted">{form.description.length} characters</span>
                  </div>
                </div>
              </div>
            </Panel>
            <div className="flex justify-end">
              <button type="button" onClick={() => setStep(1)} className="btn-dark">Continue to photos</button>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <Panel title={`Photos (${form.images.length} selected)`}>
              <p className="-mt-2 mb-4 text-sm text-muted">Pick photos from the demo library — the first selected becomes the cover image.</p>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {PHOTO_LIBRARY.map((src) => {
                  const idx = form.images.indexOf(src);
                  const selected = idx >= 0;
                  return (
                    <button
                      type="button"
                      key={src}
                      onClick={() => set("images", selected ? form.images.filter((x) => x !== src) : [...form.images, src])}
                      aria-pressed={selected}
                      className={cn("relative aspect-[4/3] overflow-hidden rounded-2xl ring-offset-2 transition", selected ? "ring-2 ring-brand" : "opacity-80 hover:opacity-100")}
                    >
                      <Image src={src} alt="" fill sizes="200px" className="object-cover" />
                      {selected && (
                        <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-brand text-[11px] font-semibold text-white">
                          {idx === 0 ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                        </span>
                      )}
                      {idx === 0 && <span className="chip absolute bottom-2 left-2 bg-white/90 text-[10px] text-ink">Cover</span>}
                    </button>
                  );
                })}
                <button type="button" onClick={() => toast("File uploads are simulated — choose from the library", "info")} className="flex aspect-[4/3] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-line text-xs text-muted hover:border-brand hover:text-brand">
                  <ImagePlus className="h-5 w-5" /> Upload
                </button>
              </div>
              {err("images")}
            </Panel>
            <Panel title="Amenities">
              <div className="flex flex-wrap gap-2">
                {ALL_AMENITIES.map((a) => {
                  const on = form.amenities.includes(a);
                  return (
                    <button type="button" key={a} onClick={() => set("amenities", on ? form.amenities.filter((x) => x !== a) : [...form.amenities, a])} className={cn("chip border py-1.5", on ? "border-brand bg-brand-soft text-brand-dark" : "border-line text-ink-soft hover:border-ink/30")}>
                      {on ? <Check className="h-3 w-3" /> : null} {a}
                    </button>
                  );
                })}
              </div>
            </Panel>
            <div className="flex justify-between">
              <button type="button" onClick={() => setStep(0)} className="btn-ghost">Back</button>
            </div>
          </>
        )}
      </div>

      {/* Summary sidebar */}
      <aside className="space-y-4 xl:sticky xl:top-8 xl:self-start">
        <div className="overflow-hidden rounded-[26px] border border-line">
          <div className="relative aspect-[4/3] bg-sand">
            {form.images[0] ? (
              <>
                <Image src={form.images[0]} alt="" fill sizes="320px" className="object-cover" />
                <button type="button" aria-label="Remove cover photo" onClick={() => set("images", form.images.slice(1))} className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90"><X className="h-4 w-4" /></button>
              </>
            ) : (
              <div className="grid h-full place-items-center text-sm text-muted">No cover photo yet</div>
            )}
          </div>
          <div className="p-5">
            <p className="text-xs text-muted">Preview</p>
            <p className="mt-1 font-semibold">{form.title || "Untitled listing"}</p>
            <p className="text-sm text-muted">{form.neighborhood || "Neighborhood"}, {form.city}</p>
            <p className="mt-3 text-lg font-semibold">{form.price ? `$${Number(form.price).toLocaleString()}` : "$—"} <span className="text-sm font-normal text-muted">/ month</span></p>
          </div>
        </div>
        <Panel title="Publishing">
          <p className="label">Status</p>
          <div className="grid grid-cols-3 gap-1 rounded-full bg-canvas p-1">
            {(["Active", "Draft", "Rented"] as ListingStatus[]).map((s) => (
              <button type="button" key={s} onClick={() => set("status", s)} className={cn("rounded-full py-1.5 text-xs font-medium", form.status === s ? "bg-white shadow-sm" : "text-muted")}>
                {s}
              </button>
            ))}
          </div>
          <label className="mt-4 flex items-center gap-2.5 text-sm">
            <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} className="h-4 w-4 accent-[#f5a623]" />
            Feature on the homepage
          </label>
          <button disabled={saving} className="btn-dark mt-5 w-full py-3">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {editing ? "Save changes" : form.status === "Active" ? "Publish listing" : "Save listing"}
          </button>
          <button type="button" onClick={() => router.push("/dashboard/landlord/properties")} className="btn-ghost mt-2 w-full">Cancel</button>
        </Panel>
      </aside>
    </form>
  );
}
