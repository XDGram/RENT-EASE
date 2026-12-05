"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { RoleToggle } from "./RoleToggle";
import { useStore } from "@/lib/store";
import type { Role } from "@/lib/types";
import { DEMO_LANDLORD_NAME, DEMO_TENANT_NAME } from "@/lib/data";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginForm() {
  const router = useRouter();
  const { login, toast } = useStore();
  const [role, setRole] = useState<Role>("tenant");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!EMAIL_RE.test(email)) errs.email = "Enter a valid email address";
    if (password.length < 6) errs.password = "Password must be at least 6 characters";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    setTimeout(() => {
      const name = role === "landlord" ? DEMO_LANDLORD_NAME : DEMO_TENANT_NAME;
      login({ name, email, role });
      toast(`Welcome back, ${name.split(" ")[0]}!`);
      router.push(role === "landlord" ? "/dashboard/landlord" : "/dashboard/tenant");
    }, 900);
  };

  const fillDemo = () => {
    setEmail(role === "landlord" ? "babatunde@rentease.demo" : "adaeze@rentease.demo");
    setPassword("demo1234");
    setErrors({});
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <RoleToggle value={role} onChange={setRole} />
      <div>
        <label className="label" htmlFor="email">Email</label>
        <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input" aria-invalid={!!errors.email} />
        {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
      </div>
      <div>
        <div className="flex items-center justify-between">
          <label className="label" htmlFor="password">Password</label>
          <button type="button" onClick={() => toast("Password reset link sent (demo)", "info")} className="mb-1.5 text-xs text-muted hover:text-ink">
            Forgot password?
          </button>
        </div>
        <div className="relative">
          <input id="password" type={show ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="input pr-12" aria-invalid={!!errors.password} />
          <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-ink">
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {errors.password && <p className="mt-1.5 text-xs text-red-500">{errors.password}</p>}
      </div>
      <button disabled={loading} className="btn-dark w-full py-3">
        {loading && <Loader2 className="h-4 w-4 animate-spin" />} Log in as {role}
      </button>
      <button type="button" onClick={fillDemo} className="btn-ghost w-full py-3">
        Use demo {role} credentials
      </button>
      <p className="text-center text-sm text-muted">
        New to RentEase?{" "}
        <Link href="/register" className="font-medium text-ink underline underline-offset-4 hover:text-brand">
          Create an account
        </Link>
      </p>
    </form>
  );
}
