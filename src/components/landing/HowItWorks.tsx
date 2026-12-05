import { CalendarCheck, FileSignature, KeyRound, Search } from "lucide-react";
import { Reveal } from "../Reveal";

const steps = [
  { icon: Search, title: "Search & filter", body: "Browse verified listings and filter by city, price, type and bedrooms." },
  { icon: CalendarCheck, title: "Book an inspection", body: "Pick a time that suits you and view the home in person or virtually." },
  { icon: FileSignature, title: "Apply online", body: "Send one tidy application straight to the landlord — no paperwork piles." },
  { icon: KeyRound, title: "Move in", body: "Sign, pay and manage your rental and requests from your dashboard." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-canvas py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-brand">How RentEase works</p>
          <h2 className="mt-2 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
            From search to keys <span className="text-muted">in four steps</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="relative h-full rounded-[28px] bg-white p-7">
                <span className="absolute right-6 top-6 text-5xl font-semibold tracking-tighter text-sand-dark">0{i + 1}</span>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand-dark">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-8 text-lg font-medium">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
