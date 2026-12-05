"use client";

import { useState } from "react";
import { CheckCircle2, CreditCard, Landmark, Loader2, Receipt, Wallet } from "lucide-react";
import { useStore } from "@/lib/store";
import { CURRENT_RENTAL_ID } from "@/lib/data";
import { cn, formatDate, formatPrice } from "@/lib/utils";
import { PageHeader, Panel, StatCard, StatusBadge } from "@/components/dashboard/ui";
import { Modal } from "@/components/Modal";

const METHODS = [
  { id: "card", label: "Debit card •••• 4242", icon: CreditCard },
  { id: "bank", label: "Bank transfer", icon: Landmark },
];

export default function PaymentsPage() {
  const { payments, payRent, getProperty, toast } = useStore();
  const rental = getProperty(CURRENT_RENTAL_ID);
  const rent = rental?.price ?? 0;
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState(METHODS[0].label);
  const [stage, setStage] = useState<"form" | "loading" | "done">("form");

  const now = new Date();
  const nextMonth = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
  const nextLabel = `${nextMonth.toLocaleString("en-US", { month: "long", timeZone: "UTC" })} rent`;
  const alreadyPaid = payments.some((p) => p.description === nextLabel);
  const totalYear = payments.filter((p) => p.date.startsWith(String(now.getUTCFullYear()))).reduce((s, p) => s + p.amount, 0);

  const close = () => {
    setOpen(false);
    setTimeout(() => setStage("form"), 300);
  };

  return (
    <>
      <PageHeader
        title={<>Payment <span className="text-muted">history</span></>}
        subtitle="All rent and deposit payments for your current lease. Payments in this demo are simulated."
        action={
          <button onClick={() => setOpen(true)} disabled={alreadyPaid} className="btn-brand">
            <Wallet className="h-4 w-4" /> {alreadyPaid ? `${nextLabel} paid` : `Pay ${nextLabel.toLowerCase()}`}
          </button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard dark icon={Wallet} label="Next payment" value={alreadyPaid ? "Paid" : formatPrice(rent)} hint={`Due ${formatDate(nextMonth.toISOString())}`} />
        <StatCard icon={Receipt} label={`Paid in ${now.getUTCFullYear()}`} value={formatPrice(totalYear)} hint={`${payments.length} transactions`} />
        <StatCard icon={CheckCircle2} label="On-time rate" value="100%" hint="Great payment record" />
      </div>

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

      <Modal open={open} onClose={close} title={stage === "done" ? "Payment complete" : `Pay ${nextLabel.toLowerCase()}`}>
        {stage === "done" ? (
          <div className="py-4 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-soft text-brand"><CheckCircle2 className="h-8 w-8" /></span>
            <p className="mt-4 text-2xl font-semibold">{formatPrice(rent)}</p>
            <p className="mt-1 text-sm text-muted">Paid with {method}. A receipt has been added to your history.</p>
            <button onClick={close} className="btn-dark mt-6">Done</button>
          </div>
        ) : (
          <>
            <div className="rounded-2xl bg-canvas p-5">
              <p className="text-sm text-muted">{rental?.title}</p>
              <p className="mt-1 text-3xl font-semibold">{formatPrice(rent)}</p>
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
                setTimeout(() => {
                  payRent({ amount: rent, description: nextLabel, method });
                  toast("Payment successful");
                  setStage("done");
                }, 1200);
              }}
              className="btn-dark mt-6 w-full py-3"
            >
              {stage === "loading" && <Loader2 className="h-4 w-4 animate-spin" />} Confirm payment
            </button>
            <p className="mt-3 text-center text-xs text-muted">Simulated payment — no money is moved.</p>
          </>
        )}
      </Modal>
    </>
  );
}
