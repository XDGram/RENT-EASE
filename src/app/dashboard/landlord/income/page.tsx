"use client";

import { useState } from "react";
import { CalendarClock, DollarSign, Download, TrendingUp, Wallet } from "lucide-react";
import { useStore } from "@/lib/store";
import { CURRENT_LANDLORD_ID, landlordTenants, monthlyIncome } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { PageHeader, Panel, StatCard, StatusBadge } from "@/components/dashboard/ui";
import { IncomeChart } from "@/components/dashboard/IncomeChart";

export default function IncomePage() {
  const { properties, getProperty, toast } = useStore();
  const [showTable, setShowTable] = useState(false);
  const ids = new Set(properties.filter((p) => p.landlordId === CURRENT_LANDLORD_ID).map((p) => p.id));
  const tenants = landlordTenants.filter((t) => ids.has(t.propertyId));
  const total = monthlyIncome.reduce((s, m) => s + m.amount, 0);
  const avg = total / monthlyIncome.length;
  const best = monthlyIncome.reduce((a, b) => (b.amount > a.amount ? b : a));
  const outstanding = tenants.filter((t) => t.paymentStatus !== "Paid").reduce((s, t) => s + t.rent, 0);

  return (
    <>
      <PageHeader
        title={<>Rental <span className="text-muted">income</span></>}
        subtitle="Mock income overview for the past 12 months."
        action={<button onClick={() => toast("Income report export is simulated in this demo", "info")} className="btn-ghost"><Download className="h-4 w-4" /> Export report</button>}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard dark icon={DollarSign} label="Collected (12 mo)" value={formatPrice(total)} hint="+18% vs previous year" />
        <StatCard icon={TrendingUp} label="Monthly average" value={formatPrice(Math.round(avg))} />
        <StatCard icon={Wallet} label="Best month" value={formatPrice(best.amount)} hint={best.month} />
        <StatCard icon={CalendarClock} label="Outstanding" value={formatPrice(outstanding)} hint={`${tenants.filter((t) => t.paymentStatus !== "Paid").length} tenants`} />
      </div>
      <Panel
        className="mt-6"
        title="Monthly income"
        action={<button onClick={() => setShowTable((s) => !s)} className="text-sm text-muted hover:text-ink">{showTable ? "Show chart" : "Show table"}</button>}
      >
        {showTable ? (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted"><th className="py-2 font-medium">Month</th><th className="py-2 text-right font-medium">Income</th></tr></thead>
            <tbody>
              {monthlyIncome.map((m) => (
                <tr key={m.month} className="border-b border-line last:border-0"><td className="py-2.5">{m.month}</td><td className="py-2.5 text-right font-medium">{formatPrice(m.amount)}</td></tr>
              ))}
            </tbody>
          </table>
        ) : (
          <IncomeChart data={monthlyIncome} height={280} />
        )}
      </Panel>
      <Panel className="mt-6" title="Rent roll by property">
        <div className="-mx-5 overflow-x-auto sm:-mx-6">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted">
                <th className="px-5 py-3 font-medium sm:px-6">Property</th>
                <th className="px-3 py-3 font-medium">Tenant</th>
                <th className="px-3 py-3 font-medium">This month</th>
                <th className="px-5 py-3 text-right font-medium sm:px-6">Rent</th>
              </tr>
            </thead>
            <tbody>
              {tenants.map((t) => (
                <tr key={t.id} className="border-b border-line last:border-0">
                  <td className="px-5 py-4 font-medium sm:px-6">{getProperty(t.propertyId)?.title}</td>
                  <td className="px-3 py-4 text-muted">{t.name}</td>
                  <td className="px-3 py-4"><StatusBadge status={t.paymentStatus} /></td>
                  <td className="px-5 py-4 text-right font-semibold sm:px-6">{formatPrice(t.rent)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
