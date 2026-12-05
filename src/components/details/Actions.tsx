"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarCheck, CheckCircle2, Loader2 } from "lucide-react";
import { Modal } from "../Modal";
import { useStore } from "@/lib/store";
import type { Property } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

function Success({ title, body, href, cta, onClose }: { title: string; body: string; href: string; cta: string; onClose: () => void }) {
  return (
    <div className="py-4 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-soft text-brand">
        <CheckCircle2 className="h-8 w-8" />
      </span>
      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
      <p className="mx-auto mt-1 max-w-xs text-sm text-muted">{body}</p>
      <div className="mt-6 flex justify-center gap-2">
        <button onClick={onClose} className="btn-ghost">Close</button>
        <Link href={href} className="btn-dark">{cta}</Link>
      </div>
    </div>
  );
}

const useSubmit = () => {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const run = (fn: () => void) => {
    setState("loading");
    setTimeout(() => {
      fn();
      setState("done");
    }, 900);
  };
  return { state, run, reset: () => setState("idle") };
};

export function ContactModal({ open, onClose, property, landlordName }: { open: boolean; onClose: () => void; property: Property; landlordName: string }) {
  const { startThread, toast } = useStore();
  const [text, setText] = useState(`Hi ${landlordName.split(" ")[0]}, I'm interested in ${property.title}. Is it still available?`);
  const [error, setError] = useState("");
  const s = useSubmit();
  const close = () => {
    onClose();
    setTimeout(s.reset, 300);
  };
  return (
    <Modal open={open} onClose={close} title={`Message ${landlordName}`}>
      {s.state === "done" ? (
        <Success title="Message sent" body={`${landlordName} usually replies quickly. You can continue the conversation from your dashboard.`} href="/dashboard/tenant/messages" cta="Open messages" onClose={close} />
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (text.trim().length < 10) return setError("Please write a message of at least 10 characters.");
            setError("");
            s.run(() => {
              startThread(property.id, text.trim());
              toast("Message sent to landlord");
            });
          }}
        >
          <label className="label" htmlFor="contact-msg">Your message</label>
          <textarea id="contact-msg" rows={5} value={text} onChange={(e) => setText(e.target.value)} className="input resize-none" />
          {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
          <button disabled={s.state === "loading"} className="btn-dark mt-5 w-full">
            {s.state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Send message
          </button>
        </form>
      )}
    </Modal>
  );
}

const TIMES = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

export function InspectionModal({ open, onClose, property }: { open: boolean; onClose: () => void; property: Property }) {
  const { requestInspection, toast } = useStore();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const s = useSubmit();
  const today = new Date().toISOString().slice(0, 10);
  const close = () => {
    onClose();
    setTimeout(s.reset, 300);
  };
  return (
    <Modal open={open} onClose={close} title="Request an inspection">
      {s.state === "done" ? (
        <Success
          title="Inspection requested"
          body={`We've sent your request for ${new Date(date).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" })} at ${time}. The landlord will confirm shortly.`}
          href="/dashboard/tenant"
          cta="Go to dashboard"
          onClose={close}
        />
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!date) return setError("Please choose a date.");
            if (date < today) return setError("Please choose a date in the future.");
            if (!time) return setError("Please choose a time slot.");
            setError("");
            s.run(() => {
              requestInspection(property.id, date, time);
              toast("Inspection request sent");
            });
          }}
        >
          <p className="mb-5 text-sm text-muted">
            Visit <span className="font-medium text-ink">{property.title}</span> in person. Choose a date and time that suits you.
          </p>
          <label className="label" htmlFor="insp-date">Date</label>
          <input id="insp-date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="input" />
          <p className="label mt-5">Time slot</p>
          <div className="grid grid-cols-3 gap-2">
            {TIMES.map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => setTime(t)}
                className={`rounded-full border py-2 text-sm transition ${time === t ? "border-ink bg-ink text-white" : "border-line hover:border-ink/30"}`}
              >
                {t}
              </button>
            ))}
          </div>
          {error && <p className="mt-3 text-xs text-red-500">{error}</p>}
          <button disabled={s.state === "loading"} className="btn-brand mt-6 w-full">
            {s.state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <CalendarCheck className="h-4 w-4" />} Request inspection
          </button>
        </form>
      )}
    </Modal>
  );
}

export function ApplyModal({ open, onClose, property }: { open: boolean; onClose: () => void; property: Property }) {
  const { submitApplication, profile, toast } = useStore();
  const [form, setForm] = useState({ moveIn: "", leaseMonths: "12", income: "", occupation: profile.occupation, message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const s = useSubmit();
  const today = new Date().toISOString().slice(0, 10);
  const close = () => {
    onClose();
    setTimeout(s.reset, 300);
  };
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <Modal open={open} onClose={close} title="Apply for this apartment" wide>
      {s.state === "done" ? (
        <Success title="Application submitted" body="Your application has been sent to the landlord. Track its status from your dashboard." href="/dashboard/tenant/applications" cta="View applications" onClose={close} />
      ) : (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            const errs: Record<string, string> = {};
            if (!form.moveIn) errs.moveIn = "Choose a move-in date";
            else if (form.moveIn < today) errs.moveIn = "Move-in date must be in the future";
            if (!form.income || Number(form.income) <= 0) errs.income = "Enter your monthly income";
            if (!form.occupation.trim()) errs.occupation = "Enter your occupation";
            if (form.message.trim().length < 20) errs.message = "Tell the landlord a little about yourself (20+ characters)";
            setErrors(errs);
            if (Object.keys(errs).length) return;
            s.run(() => {
              submitApplication({
                propertyId: property.id,
                moveIn: form.moveIn,
                leaseMonths: Number(form.leaseMonths),
                income: Number(form.income),
                occupation: form.occupation.trim(),
                message: form.message.trim(),
              });
              toast("Application submitted");
            });
          }}
          className="grid gap-4 sm:grid-cols-2"
        >
          <div className="rounded-2xl bg-canvas p-4 text-sm sm:col-span-2">
            <span className="font-medium">{property.title}</span> · {formatPrice(property.price)}/yr · Applying as <span className="font-medium">{profile.name}</span>
          </div>
          <div>
            <label className="label" htmlFor="ap-move">Move-in date</label>
            <input id="ap-move" type="date" min={today} value={form.moveIn} onChange={set("moveIn")} className="input" />
            {errors.moveIn && <p className="mt-1 text-xs text-red-500">{errors.moveIn}</p>}
          </div>
          <div>
            <label className="label" htmlFor="ap-lease">Lease length</label>
            <select id="ap-lease" value={form.leaseMonths} onChange={set("leaseMonths")} className="input">
              {[12, 24, 36].map((m) => (
                <option key={m} value={m}>{m / 12} year{m > 12 ? "s" : ""}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="ap-occ">Occupation</label>
            <input id="ap-occ" value={form.occupation} onChange={set("occupation")} className="input" />
            {errors.occupation && <p className="mt-1 text-xs text-red-500">{errors.occupation}</p>}
          </div>
          <div>
            <label className="label" htmlFor="ap-inc">Monthly income (₦)</label>
            <input id="ap-inc" type="number" min={0} value={form.income} onChange={set("income")} placeholder="e.g. 800000" className="input" />
            {errors.income && <p className="mt-1 text-xs text-red-500">{errors.income}</p>}
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="ap-msg">Message to landlord</label>
            <textarea id="ap-msg" rows={4} value={form.message} onChange={set("message")} placeholder="Introduce yourself, your work, and who will live with you." className="input resize-none" />
            {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
          </div>
          <button disabled={s.state === "loading"} className="btn-dark sm:col-span-2">
            {s.state === "loading" && <Loader2 className="h-4 w-4 animate-spin" />} Submit application
          </button>
        </form>
      )}
    </Modal>
  );
}
