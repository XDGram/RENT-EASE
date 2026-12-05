"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { RoleToggle } from "./RoleToggle";
import { useStore } from "@/lib/store";
import type { Role } from "@/lib/types";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RegisterForm() {
  const router = useRouter();
  const sp = useSearchParams();
  const { login, toast } = useStore();
  const [role, setRole] = useState<Role>(sp.get("role") === "landlord" ? "landlord" : "tenant");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "", terms: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const checks = [
    { ok: form.password.length >= 8, label: "8+ characters" },
    { ok: /[A-Z]/.test(form.password), label: "Uppercase letter" },
    { ok: /\d/.test(form.password), label: "Number" },
  ];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Enter your full name";
    if (!EMAIL_RE.test(form.email)) errs.email = "Enter a valid email address";
    if (form.phone && !/^[+\d\s()-]{7,}$/.test(form.phone)) errs.phone = "Enter a valid phone number";
    if (!checks.every((c) => c.ok)) errs.password = "Password doesn't meet all requirements";
    if (form.confirm !== form.password) errs.confirm = "Passwords don't match";
    if (!form.terms) errs.terms = "Please accept the terms to continue";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    setTimeout(() => {
      login({ name: form.name.trim(), email: form.email, role });
      toast("Account created — welcome to RentEase!");
      router.push(role === "landlord" ? "/dashboard/landlord" : "/dashboard/tenant");
    }, 1000);
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <RoleToggle value={role} onChange={setRole} />
      <div>
        <label className="label" htmlFor="name">Full name</label>
        <input id="name" autoComplete="name" value={form.name} onChange={set("name")} placeholder="Chidi Okeke" className="input" />
        {errors.name && <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className="input" />
          {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
        </div>
        <div>
          <label className="label" htmlFor="phone">Phone <span className="normal-case tracking-normal text-faint">(optional)</span></label>
          <input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="+234 803 000 0000" className="input" />
          {errors.phone && <p className="mt-1.5 text-xs text-red-500">{errors.phone}</p>}
        </div>
      </div>
      <div>
        <label className="label" htmlFor="password">Password</label>
        <input id="password" type="password" autoComplete="new-password" value={form.password} onChange={set("password")} className="input" />
        <div className="mt-2 flex flex-wrap gap-2">
          {checks.map((c) => (
            <span key={c.label} className={cn("chip", c.ok ? "bg-brand-soft text-brand-dark" : "bg-canvas text-muted")}>
              <Check className="h-3 w-3" /> {c.label}
            </span>
          ))}
        </div>
        {errors.password && <p className="mt-1.5 text-xs text-red-500">{errors.password}</p>}
      </div>
      <div>
        <label className="label" htmlFor="confirm">Confirm password</label>
        <input id="confirm" type="password" autoComplete="new-password" value={form.confirm} onChange={set("confirm")} className="input" />
        {errors.confirm && <p className="mt-1.5 text-xs text-red-500">{errors.confirm}</p>}
      </div>
      <label className="flex items-start gap-2.5 text-sm text-ink-soft">
        <input type="checkbox" checked={form.terms} onChange={set("terms")} className="mt-0.5 h-4 w-4 accent-[#f5a623]" />
        I agree to the RentEase Terms of Service and Privacy Policy.
      </label>
      {errors.terms && <p className="-mt-2 text-xs text-red-500">{errors.terms}</p>}
      <button disabled={loading} className="btn-dark w-full py-3">
        {loading && <Loader2 className="h-4 w-4 animate-spin" />} Create {role} account
      </button>
      <p className="text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-ink underline underline-offset-4 hover:text-brand">
          Log in
        </Link>
      </p>
    </form>
  );
}
