import { PageHeader } from "@/components/dashboard/ui";
import { PropertyForm } from "@/components/dashboard/PropertyForm";

export default function NewPropertyPage() {
  return (
    <>
      <PageHeader title={<>Add a <span className="text-muted">property</span></>} subtitle="Create a new listing. Active listings appear in the marketplace immediately." />
      <PropertyForm />
    </>
  );
}
