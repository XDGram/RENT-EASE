"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Bath, BedDouble, Building2, Eye, MapPin, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { CURRENT_LANDLORD_ID } from "@/lib/data";
import type { ListingStatus } from "@/lib/types";
import { bedLabel, cn, formatPrice } from "@/lib/utils";
import { PageHeader, StatusBadge } from "@/components/dashboard/ui";
import { EmptyState } from "@/components/EmptyState";
import { Modal } from "@/components/Modal";

export default function MyProperties() {
  const { properties, updateProperty, deleteProperty, applications, toast } = useStore();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"All" | ListingStatus>("All");
  const [confirm, setConfirm] = useState<string | null>(null);
  const mine = properties.filter((p) => p.landlordId === CURRENT_LANDLORD_ID);
  const list = mine.filter((p) => (status === "All" || p.status === status) && `${p.title} ${p.neighborhood} ${p.city}`.toLowerCase().includes(q.toLowerCase()));
  const toDelete = mine.find((p) => p.id === confirm);

  return (
    <>
      <PageHeader
        title={<>My <span className="text-muted">properties</span></>}
        subtitle="Manage, edit and publish your listings."
        action={<Link href="/dashboard/landlord/properties/new" className="btn-brand"><Plus className="h-4 w-4" /> Add property</Link>}
      />
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {(["All", "Active", "Draft", "Rented"] as const).map((s) => (
            <button key={s} onClick={() => setStatus(s)} className={cn("shrink-0 rounded-full px-4 py-2 text-sm", status === s ? "bg-ink text-white" : "bg-canvas text-ink-soft hover:bg-sand")}>
              {s} <span className="opacity-60">({s === "All" ? mine.length : mine.filter((p) => p.status === s).length})</span>
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 rounded-full border border-line px-4 py-2.5 sm:w-72">
          <Search className="h-4 w-4 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search listings" aria-label="Search listings" className="w-full bg-transparent text-sm outline-none" />
        </label>
      </div>

      {list.length === 0 ? (
        <EmptyState icon={Building2} title="No listings found" description="Try another filter, or create a new listing." action={<Link href="/dashboard/landlord/properties/new" className="btn-dark">Add property</Link>} />
      ) : (
        <div className="space-y-4">
          {list.map((p) => {
            const appCount = applications.filter((a) => a.propertyId === p.id).length;
            return (
              <article key={p.id} className="grid gap-5 rounded-[26px] border border-line p-4 sm:p-5 md:grid-cols-[200px_1fr_auto] md:items-center">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand">
                  <Image src={p.images[0]} alt="" fill sizes="200px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">{p.title}</h3>
                    <StatusBadge status={p.status} />
                    {p.featured && <span className="chip bg-ink text-white">Featured</span>}
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-sm text-muted"><MapPin className="h-3.5 w-3.5" /> {p.neighborhood}, {p.city}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-soft">
                    <span className="font-semibold text-ink">{formatPrice(p.price)}/yr</span>
                    <span className="flex items-center gap-1"><BedDouble className="h-4 w-4 text-muted" /> {bedLabel(p.bedrooms)}</span>
                    <span className="flex items-center gap-1"><Bath className="h-4 w-4 text-muted" /> {p.bathrooms}</span>
                    <span className="flex items-center gap-1"><Eye className="h-4 w-4 text-muted" /> {(p.views ?? 0).toLocaleString()} views</span>
                    <Link href="/dashboard/landlord/applications" className="text-brand-dark hover:underline">{appCount} applications</Link>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-stretch">
                  <select
                    aria-label={`Status for ${p.title}`}
                    value={p.status}
                    onChange={(e) => {
                      updateProperty(p.id, { status: e.target.value as ListingStatus });
                      toast(`Listing marked as ${e.target.value}`);
                    }}
                    className="input w-auto rounded-full py-2"
                  >
                    <option>Active</option>
                    <option>Draft</option>
                    <option>Rented</option>
                  </select>
                  <div className="flex gap-2">
                    <Link href={`/dashboard/landlord/properties/${p.id}/edit`} className="btn-ghost flex-1 px-4"><Pencil className="h-4 w-4" /> Edit</Link>
                    <Link href={`/apartments/${p.id}`} aria-label="View public listing" className="btn-ghost px-3"><Eye className="h-4 w-4" /></Link>
                    <button onClick={() => setConfirm(p.id)} aria-label={`Delete ${p.title}`} className="btn-ghost px-3 text-red-500 hover:border-red-200 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal open={!!confirm} onClose={() => setConfirm(null)} title="Delete listing?">
        <p className="text-sm text-muted">
          <span className="font-medium text-ink">{toDelete?.title}</span> will be removed from the marketplace. This can&apos;t be undone (except by resetting the demo).
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={() => setConfirm(null)} className="btn-ghost">Cancel</button>
          <button
            onClick={() => {
              if (confirm) deleteProperty(confirm);
              setConfirm(null);
              toast("Listing deleted", "info");
            }}
            className="btn bg-red-500 text-white hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </Modal>
    </>
  );
}
