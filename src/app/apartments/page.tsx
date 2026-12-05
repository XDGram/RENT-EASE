import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Marketplace } from "@/components/marketplace/Marketplace";

export const metadata = { title: "Apartments for rent — RentEase" };

export default function ApartmentsPage() {
  return (
    <>
      <Navbar />
      <main>
        <Suspense fallback={<div className="container-x py-24 text-center text-muted">Loading apartments…</div>}>
          <Marketplace />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
