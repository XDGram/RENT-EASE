import Image from "next/image";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Reveal } from "../Reveal";

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 bg-canvas py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
            Loved by renters <span className="text-muted">
              <br className="hidden sm:block" />
              and landlords
            </span>
          </h2>
          <div className="flex items-center gap-2 text-sm text-muted">
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-brand text-brand" />
              ))}
            </span>
            4.9 from 12,400 reviews
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 0.08}>
              <figure className="flex h-full flex-col justify-between rounded-[28px] bg-white p-7 sm:p-9">
                <blockquote className="text-lg leading-relaxed tracking-tight text-ink-soft">“{t.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <Image src={t.avatar} alt={t.name} width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <p className="font-medium">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
