"use client";

import Link from "next/link";
import { use } from "react";
import { Building2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { PageHeader } from "@/components/dashboard/ui";
import { PropertyForm } from "@/components/dashboard/PropertyForm";
import { EmptyState } from "@/components/EmptyState";

export default function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { getProperty, hydrated } = useStore();
  const property = getProperty(id);
  if (!hydrated) return <p className="text-muted">Loading…</p>;
  if (!property)
    return <EmptyState icon={Building2} title="Listing not found" description="It may have been deleted." action={<Link href="/dashboard/landlord/properties" className="btn-dark">Back to properties</Link>} />;
  return (
    <>
      <PageHeader title={<>Edit <span className="text-muted">listing</span></>} subtitle={property.title} action={<Link href={`/apartments/${property.id}`} className="btn-ghost">View public page</Link>} />
      <PropertyForm key={property.id} property={property} />
    </>
  );
}
