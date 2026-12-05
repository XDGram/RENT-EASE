import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2", className)} aria-label="RentEase home">
      <span className="relative grid h-8 w-8 place-items-center rounded-full bg-brand shadow-[0_4px_14px_-4px_rgba(245,166,35,0.8)] transition-transform group-hover:rotate-12">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11.5 12 5l8 6.5" />
          <path d="M7 10v8.5h10V10" />
        </svg>
      </span>
      <span className={cn("text-lg font-semibold tracking-tight", light ? "text-white" : "text-ink")}>
        RENT<span className="text-brand">EASE</span>
      </span>
    </Link>
  );
}
