"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Loader2, RotateCcw } from "lucide-react";
import { useStore } from "@/lib/store";
import { AVATARS } from "@/lib/data";
import { PageHeader, Panel } from "@/components/dashboard/ui";
import { cn } from "@/lib/utils";

function Toggle({ checked, onChange, label, desc }: { checked: boolean; onChange: (v: boolean) => void; label: string; desc: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted">{desc}</p>
      </div>
      <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className={cn("relative h-6 w-11 shrink-0 rounded-full transition", checked ? "bg-brand" : "bg-sand-dark")}>
        <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", checked ? "left-[22px]" : "left-0.5")} />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const { profile, updateProfile, resetDemo, toast, hydrated } = useStore();
  const [form, setForm] = useState(profile);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (hydrated) setForm(profile);
  }, [hydrated, profile]);

  const dirty = JSON.stringify(form) !== JSON.stringify(profile);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSaving(true);
    setTimeout(() => {
      updateProfile(form);
      setSaving(false);
      toast("Profile updated");
    }, 700);
  };

  const field = (k: "name" | "email" | "phone" | "occupation", label: string, type = "text") => (
    <div>
      <label className="label" htmlFor={k}>{label}</label>
      <input id={k} type={type} value={form[k]} onChange={(e) => setForm((f) => ({ ...f, [k]: e.target.value }))} className="input" />
      {errors[k] && <p className="mt-1 text-xs text-red-500">{errors[k]}</p>}
    </div>
  );

  return (
    <>
      <PageHeader title={<>Profile <span className="text-muted">settings</span></>} subtitle="Manage your personal details and notification preferences." />
      <form onSubmit={save} className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Panel title="Personal information">
          <div className="mb-6 flex items-center gap-4">
            <Image src={AVATARS.f2} alt="" width={72} height={72} className="h-18 w-18 rounded-full object-cover" />
            <div>
              <p className="font-semibold">{profile.name}</p>
              <button type="button" onClick={() => toast("Photo upload is simulated in this demo", "info")} className="text-sm text-brand-dark hover:underline">
                Change photo
              </button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {field("name", "Full name")}
            {field("email", "Email", "email")}
            {field("phone", "Phone", "tel")}
            {field("occupation", "Occupation")}
            <div className="sm:col-span-2">
              <label className="label" htmlFor="bio">About you</label>
              <textarea id="bio" rows={3} value={form.bio} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} className="input resize-none" />
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <button type="button" disabled={!dirty} onClick={() => setForm(profile)} className="btn-ghost">Cancel</button>
            <button disabled={!dirty || saving} className="btn-dark">{saving && <Loader2 className="h-4 w-4 animate-spin" />} Save changes</button>
          </div>
        </Panel>
        <div className="space-y-6">
          <Panel title="Notifications">
            <div className="divide-y divide-line">
              <Toggle checked={form.notifyEmail} onChange={(v) => setForm((f) => ({ ...f, notifyEmail: v }))} label="Email updates" desc="Application decisions and new messages" />
              <Toggle checked={form.notifySms} onChange={(v) => setForm((f) => ({ ...f, notifySms: v }))} label="SMS reminders" desc="Rent due dates and inspection reminders" />
            </div>
          </Panel>
          <Panel title="Demo data">
            <p className="text-sm text-muted">Your saved apartments, applications, messages and listings are stored in this browser. Reset to start fresh.</p>
            <button type="button" onClick={resetDemo} className="btn-ghost mt-4"><RotateCcw className="h-4 w-4" /> Reset demo data</button>
          </Panel>
        </div>
      </form>
    </>
  );
}
