import Image from "next/image";
import { Star } from "lucide-react";
import { Logo } from "../Logo";
import { AUTH_IMAGE, AVATARS } from "@/lib/data";

export function AuthShell({ children, title, subtitle }: { children: React.ReactNode; title: React.ReactNode; subtitle: string }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <h1 className="text-4xl font-medium tracking-[-0.03em]">{title}</h1>
          <p className="mt-2 text-sm text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
        <p className="text-center text-xs text-faint">Demo only — no real account is created and no data leaves your browser.</p>
      </div>
      <div className="relative m-3 hidden overflow-hidden rounded-[40px] lg:block">
        <Image src={AUTH_IMAGE} alt="Modern terrace duplex in Lagos" fill priority sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
        <div className="absolute inset-x-10 bottom-10 rounded-[28px] bg-white/15 p-7 text-white backdrop-blur-xl">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-brand text-brand" />
            ))}
          </div>
          <p className="mt-3 text-lg leading-relaxed">
            “I found my flat in four days — no agent wahala — and booked the inspection straight from my phone.”
          </p>
          <div className="mt-5 flex items-center gap-3">
            <Image src={AVATARS.f2} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
            <div className="text-sm">
              <p className="font-medium">Adaeze Nwosu</p>
              <p className="text-white/70">Tenant in Yaba, Lagos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
