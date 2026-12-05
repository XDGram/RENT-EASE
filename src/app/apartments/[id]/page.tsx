import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PropertyDetails } from "@/components/details/PropertyDetails";

export default async function ApartmentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <Navbar />
      <main>
        <PropertyDetails id={id} />
      </main>
      <Footer />
    </>
  );
}
