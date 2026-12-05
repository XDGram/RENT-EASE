import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="container-x py-24 text-center">
        <p className="text-8xl font-semibold tracking-tighter text-sand-dark">404</p>
        <h1 className="mt-4 text-3xl font-medium tracking-tight">This page has moved out</h1>
        <p className="mt-2 text-muted">The page you&apos;re looking for doesn&apos;t exist.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn-ghost">Go home</Link>
          <Link href="/apartments" className="btn-dark">Browse apartments</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
