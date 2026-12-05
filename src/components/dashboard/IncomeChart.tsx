"use client";

import { useState } from "react";
import { formatNairaShort, formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

/** Single-series bar chart of money collected per month, with per-bar hover tooltip. */
export function IncomeChart({ data, height = 220 }: { data: { month: string; amount: number }[]; height?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.amount));
  const mag = Math.pow(10, Math.floor(Math.log10(Math.max(max, 1))));
  const top = Math.ceil(max / (mag / 2)) * (mag / 2);
  const ticks = [0, top / 2, top];
  const current = new Date().getMonth();

  return (
    <figure aria-label="Rent collected per month in 2026">
      <div className="relative flex gap-3" style={{ height }}>
        {/* y-axis */}
        <div className="flex w-12 flex-col-reverse justify-between pb-6 text-right text-[11px] text-muted">
          {ticks.map((t) => (
            <span key={t} className="-translate-y-1/2 leading-none first:translate-y-1/2">{formatNairaShort(t)}</span>
          ))}
        </div>
        <div className="relative flex-1">
          {/* grid lines */}
          <div className="absolute inset-x-0 bottom-6 top-0 flex flex-col justify-between">
            {ticks.map((t) => (
              <div key={t} className="border-t border-line" />
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-0 top-0 flex items-end gap-[2px]">
            {data.map((d, i) => {
              const h = (d.amount / top) * (height - 24);
              return (
                <div
                  key={d.month}
                  className="group relative flex h-full flex-1 flex-col items-center justify-end"
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                  tabIndex={0}
                  aria-label={`${d.month}: ${formatPrice(d.amount)}`}
                >
                  {hover === i && (
                    <div className="pointer-events-none absolute z-10 -translate-y-2 whitespace-nowrap rounded-xl bg-ink px-3 py-1.5 text-xs text-white shadow-lg" style={{ bottom: h + 24 }}>
                      <span className="text-white/60">{d.month}</span> <span className="font-semibold">{formatPrice(d.amount)}</span>
                    </div>
                  )}
                  <div
                    className={cn(
                      "w-full max-w-7 rounded-t-[4px] transition-colors",
                      i === current ? "bg-brand" : hover === i ? "bg-brand/70" : "bg-brand/35",
                    )}
                    style={{ height: h }}
                  />
                  <span className={cn("mt-2 h-4 text-[11px]", i === current ? "font-medium text-ink" : "text-muted")}>{d.month}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </figure>
  );
}
