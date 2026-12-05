import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "../Reveal";

export function CTA() {
  return (
    <section className="container-x pt-20 lg:pt-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] bg-brand px-8 py-14 text-white sm:px-14 sm:py-20">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" />
          <div className="absolute -bottom-32 right-40 h-72 w-72 rounded-full bg-white/10" />
          <div className="relative max-w-2xl">
            <h2 className="text-4xl font-medium leading-tight tracking-[-0.03em] sm:text-5xl">Ready to find your next home?</h2>
            <p className="mt-4 text-white/85">Create a free account to save apartments, apply online and chat with landlords.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register?role=tenant" className="btn bg-white text-ink hover:bg-white/90">
                I&apos;m looking to rent <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/register?role=landlord" className="btn bg-ink text-white hover:bg-ink-soft">
                I&apos;m a landlord
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
