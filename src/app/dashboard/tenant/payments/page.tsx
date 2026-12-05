"use client";

import { useState } from "react";
import { CalendarClock, CheckCircle2, CreditCard, Landmark, Loader2, Receipt, Wallet } from "lucide-react";
import { useStore } from "@/lib/store";
import { LEASE, UPCOMING_BILLS } from "@/lib/data";
import { cn, formatDate, formatPrice } from "@/lib/utils";
import { PageHeader, Panel, StatCard, StatusBadge } from "@/components/dashboard/ui";
import { Modal } from "@/components/Modal";

const METHODS = [
  { id: "card", label: "Debit card •••• 4242", icon: CreditCard },
  { id: "bank", label: "Bank transfer", icon: Landmark },
];

export default function PaymentsPage() {
  const { payments, payRent, toast } = useStore();
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState(METHODS[0].label);
  const [stage, setStage] = useState<"form" | "loading" | "done">("form");
  const bills = UPCOMING_BILLS.filter((b) => !payments.some((p) => p.description === b.description));
  const [billIdx, setBillIdx] = useState(0);
  const bill = bills[Math.min(billIdx, bills.length - 1)];
  const [paid, setPaid] = useState<{ description: string; amount: number } | null>(null);

  const totalLease = payments.filter((p) => p.date >= "2026-06-01").reduce((s, p) => s + p.amount, 0);

  const close = () => {
    setOpen(false);
    setTimeout(() => {
      setStage("form");
      setBillIdx(0);
    }, 300);
  };

  return (
    <>
      <PageHeader
        title={<>Payment <span className="text-muted">history</span></>}
        subtitle="Rent is paid yearly in advance; estate service charge is paid quarterly. Payments in this demo are simulated."
        action={
          <button onClick={() => setOpen(true)} disabled={bills.length === 0} className="btn-brand">
            <Wallet className="h-4 w-4" /> {bills.length ? "Make a payment" : "All bills paid"}
          </button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          dark
          icon={CalendarClock}
          label="Next bill"
          value={bills[0] ? formatPrice(bills[0].amount) : "None"}
          hint={bills[0] ? `${bills[0].description} · due ${formatDate(bills[0].due)}` : "You're fully paid up"}
        />
        <StatCard icon={Receipt} label="Paid this lease" value={formatPrice(totalLease)} hint={`Lease ${formatDate(LEASE.start)} – ${formatDate(LEASE.end)}`} />
        <StatCard icon={CheckCircle2} label="On-time rate" value="100%" hint="Great payment record" />
      </div>

      {bills.length > 0 && (
        <Panel title="Upcoming" className="mt-6">
          <ul className="divide-y divide-line">
            {bills.map((b) => (
              <li key={b.description} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-medium">{b.description}</p>
                  <p className="text-xs text-muted">Due {formatDate(b.due)}</p>
                </div>
                <span className="font-semibold">{formatPrice(b.amount)}</span>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      <Panel title="Transactions" className="mt-6">
        <div className="-mx-5 overflow-x-auto sm:-mx-6">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
                <th className="px-5 py-3 font-medium sm:px-6">Date</th>
                <th className="px-3 py-3 font-medium">Description</th>
                <th className="px-3 py-3 font-medium">Method</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium sm:px-6">Amount</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id} className="border-b border-line last:border-0 hover:bg-canvas/60">
                  <td className="px-5 py-4 text-muted sm:px-6">{formatDate(p.date)}</td>
                  <td className="px-3 py-4 font-medium">{p.description}</td>
                  <td className="px-3 py-4 text-muted">{p.method}</td>
                  <td className="px-3 py-4"><StatusBadge status={p.status} /></td>
                  <td className="px-5 py-4 text-right font-semibold sm:px-6">{formatPrice(p.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Modal open={open} onClose={close} title={stage === "done" ? "Payment complete" : "Make a payment"}>
        {stage === "done" && paid ? (
          <div className="py-4 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-soft text-brand"><CheckCircle2 className="h-8 w-8" /></span>
            <p className="mt-4 text-2xl font-semibold">{formatPrice(paid.amount)}</p>
            <p className="mt-1 text-sm text-muted">{paid.description} paid with {method}. A receipt has been added to your history.</p>
            <button onClick={close} className="btn-dark mt-6">Done</button>
          </div>
        ) : bill ? (
          <>
            <p className="label">What are you paying for?</p>
            <div className="space-y-2">
              {bills.map((b, i) => (
                <button key={b.description} type="button" onClick={() => setBillIdx(i)} className={cn("flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left text-sm transition", bill.description === b.description ? "border-brand bg-brand-soft/50" : "border-line hover:border-ink/20")}>
                  <span>
                    <span className="block font-medium">{b.description}</span>
                    <span className="text-xs text-muted">Due {formatDate(b.due)}</span>
                  </span>
                  <span className="font-semibold">{formatPrice(b.amount)}</span>
                </button>
              ))}
            </div>
            <p className="label mt-6">Payment method</p>
            <div className="space-y-2">
              {METHODS.map((m) => (
                <button key={m.id} type="button" onClick={() => setMethod(m.label)} className={cn("flex w-full items-center gap-3 rounded-2xl border p-4 text-left text-sm transition", method === m.label ? "border-brand bg-brand-soft/50" : "border-line hover:border-ink/20")}>
                  <m.icon className="h-4 w-4 text-brand" /> {m.label}
                  <span className={cn("ml-auto h-4 w-4 rounded-full border-2", method === m.label ? "border-brand bg-brand" : "border-line")} />
                </button>
              ))}
            </div>
            <button
              disabled={stage === "loading"}
              onClick={() => {
                setStage("loading");
                const target = bill;
                setTimeout(() => {
                  payRent({ amount: target.amount, description: target.description, method });
                  setPaid(target);
                  toast("Payment successful");
                  setStage("done");
                }, 1200);
              }}
              className="btn-dark mt-6 w-full py-3"
            >
              {stage === "loading" && <Loader2 className="h-4 w-4 animate-spin" />} Pay {formatPrice(bill.amount)}
            </button>
            <p className="mt-3 text-center text-xs text-muted">Simulated payment — no money is moved.</p>
          </>
        ) : null}
      </Modal>
    </>
  );
}
