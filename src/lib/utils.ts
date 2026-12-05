import { clsx, type ClassValue } from "clsx";

export const cn = (...inputs: ClassValue[]) => clsx(inputs);

export const formatPrice = (n: number) =>
  `₦${Math.round(n).toLocaleString("en-NG")}`;

/** Compact Naira, e.g. ₦1.2M or ₦450k. */
export const formatNairaShort = (n: number) =>
  n >= 1_000_000 ? `₦${+(n / 1_000_000).toFixed(1)}M` : n >= 1_000 ? `₦${Math.round(n / 1_000)}k` : `₦${n}`;

export const formatDate = (iso: string, opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }) =>
  new Date(iso).toLocaleDateString("en-GB", { timeZone: "UTC", ...opts });

export const timeAgo = (iso: string) => {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(iso);
};

export const bedLabel = (n: number) => (n === 0 ? "Self-con" : `${n} bed${n > 1 ? "s" : ""}`);

export const uid = (prefix = "id") => `${prefix}-${Math.random().toString(36).slice(2, 9)}`;

export const isNew = (iso: string) => Date.now() - new Date(iso).getTime() < 1000 * 60 * 60 * 24 * 7;
