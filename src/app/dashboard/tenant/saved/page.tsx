"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/lib/store";
import { PageHeader } from "@/components/dashboard/ui";
import { PropertyCard } from "@/components/PropertyCard";
import { EmptyState } from "@/components/EmptyState";

export default function SavedPage() {
  const { saved, properties } = useStore();
  const list = properties.filter((p) => saved.includes(p.id));
  return (
    <>
      <PageHeader title={<>Saved <span className="text-muted">apartments</span></>} subtitle={`${list.length} ${list.length === 1 ? "home" : "homes"} on your shortlist. Tap the heart to remove.`} />
      {list.length === 0 ? (
        <EmptyState icon={Heart} title="No saved apartments" description="Tap the heart on any listing to keep it here for later." action={<Link href="/apartments" className="btn-dark">Browse apartments</Link>} />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      )}
    </>
  );
}
