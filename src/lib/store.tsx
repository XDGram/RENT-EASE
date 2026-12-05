"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, X } from "lucide-react";
import {
  AVATARS,
  CURRENT_LANDLORD_ID,
  CURRENT_TENANT_ID,
  landlords,
  seedApplications,
  seedMaintenance,
  seedProperties,
  seedThreads,
  tenantPayments,
} from "./data";
import type {
  Application,
  ApplicationStatus,
  Inspection,
  MaintenanceRequest,
  MaintenanceStatus,
  Payment,
  Profile,
  Property,
  Thread,
  User,
} from "./types";
import { uid } from "./utils";

interface PersistedState {
  user: User | null;
  properties: Property[];
  saved: string[];
  applications: Application[];
  threads: Thread[];
  maintenance: MaintenanceRequest[];
  inspections: Inspection[];
  payments: Payment[];
  profile: Profile;
}

const defaultProfile: Profile = {
  name: "Adaeze Nwosu",
  email: "adaeze.nwosu@rentease.demo",
  phone: "+234 802 555 0101",
  occupation: "Product designer",
  bio: "Designer, plant collector and weekend cyclist. Looking for bright spaces close to good coffee.",
  notifyEmail: true,
  notifySms: false,
};

const initialState = (): PersistedState => ({
  user: null,
  properties: seedProperties,
  saved: ["p1", "p4", "p8"],
  applications: seedApplications,
  threads: seedThreads,
  maintenance: seedMaintenance,
  inspections: [],
  payments: tenantPayments,
  profile: defaultProfile,
});

type Toast = { id: string; message: string; tone: "success" | "info" };

interface StoreValue extends PersistedState {
  hydrated: boolean;
  // auth
  login: (user: User) => void;
  logout: () => void;
  // saved
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  // properties
  getProperty: (id: string) => Property | undefined;
  addProperty: (p: Omit<Property, "id" | "listedAt" | "rating" | "reviews" | "landlordId">) => Property;
  updateProperty: (id: string, patch: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  // applications
  submitApplication: (a: Pick<Application, "propertyId" | "moveIn" | "leaseMonths" | "message" | "income" | "occupation">) => void;
  setApplicationStatus: (id: string, status: ApplicationStatus) => void;
  withdrawApplication: (id: string) => void;
  hasApplied: (propertyId: string) => boolean;
  // messaging
  sendMessage: (threadId: string, from: "tenant" | "landlord", text: string) => void;
  startThread: (propertyId: string, text?: string) => string;
  markRead: (threadId: string, who: "tenant" | "landlord") => void;
  // maintenance
  submitMaintenance: (r: Pick<MaintenanceRequest, "category" | "title" | "description" | "priority" | "propertyId">) => void;
  setMaintenanceStatus: (id: string, status: MaintenanceStatus) => void;
  // inspections
  requestInspection: (propertyId: string, date: string, time: string) => void;
  // payments
  payRent: (p: Pick<Payment, "amount" | "description" | "method">) => void;
  // profile
  updateProfile: (p: Partial<Profile>) => void;
  resetDemo: () => void;
  // toasts
  toast: (message: string, tone?: Toast["tone"]) => void;
}

const StoreContext = createContext<StoreValue | null>(null);
const STORAGE_KEY = "rentease-demo-ng-v1";

const AUTO_REPLIES = [
  "Thank you for your message! I'll get back to you shortly with more details.",
  "Great question — yes, that should be possible. Let me confirm and follow up today.",
  "Thanks for reaching out. Would you like to come for an inspection this week?",
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(initialState);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setState({ ...initialState(), ...JSON.parse(raw) });
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const toast = useCallback((message: string, tone: Toast["tone"] = "success") => {
    const id = uid("toast");
    setToasts((t) => [...t, { id, message, tone }]);
    timers.current.push(setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200));
  }, []);

  const value = useMemo<StoreValue>(() => {
    const set = (fn: (s: PersistedState) => Partial<PersistedState>) => setState((s) => ({ ...s, ...fn(s) }));

    const scheduleReply = (threadId: string, from: "tenant" | "landlord") => {
      const replier = from === "tenant" ? "landlord" : "tenant";
      const text =
        replier === "landlord"
          ? AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)]
          : "Thank you sir/ma, that works for me.";
      timers.current.push(
        setTimeout(() => {
          setState((s) => ({
            ...s,
            threads: s.threads.map((t) =>
              t.id === threadId
                ? { ...t, messages: [...t.messages, { id: uid("m"), from: replier, text, at: new Date().toISOString() }] }
                : t,
            ),
          }));
        }, 1800),
      );
    };

    return {
      ...state,
      hydrated,
      login: (user) => {
        set((s) => ({
          user,
          profile: user.role === "tenant" ? { ...s.profile, name: user.name, email: user.email } : s.profile,
        }));
      },
      logout: () => set(() => ({ user: null })),

      isSaved: (id) => state.saved.includes(id),
      toggleSaved: (id) => {
        const wasSaved = state.saved.includes(id);
        set((s) => ({ saved: wasSaved ? s.saved.filter((x) => x !== id) : [...s.saved, id] }));
        toast(wasSaved ? "Removed from saved apartments" : "Saved to your apartments", wasSaved ? "info" : "success");
      },

      getProperty: (id) => state.properties.find((p) => p.id === id),
      addProperty: (p) => {
        const property: Property = {
          ...p,
          id: uid("p"),
          landlordId: CURRENT_LANDLORD_ID,
          listedAt: new Date().toISOString(),
          rating: 0,
          reviews: 0,
          views: 0,
        };
        set((s) => ({ properties: [property, ...s.properties] }));
        return property;
      },
      updateProperty: (id, patch) =>
        set((s) => ({ properties: s.properties.map((p) => (p.id === id ? { ...p, ...patch } : p)) })),
      deleteProperty: (id) =>
        set((s) => ({ properties: s.properties.filter((p) => p.id !== id), saved: s.saved.filter((x) => x !== id) })),

      submitApplication: (a) => {
        set((s) => ({
          applications: [
            {
              ...a,
              id: uid("a"),
              applicantId: CURRENT_TENANT_ID,
              applicantName: s.profile.name,
              applicantAvatar: AVATARS.f2,
              applicantEmail: s.profile.email,
              status: "Pending",
              createdAt: new Date().toISOString(),
            },
            ...s.applications,
          ],
        }));
      },
      setApplicationStatus: (id, status) =>
        set((s) => ({ applications: s.applications.map((a) => (a.id === id ? { ...a, status } : a)) })),
      withdrawApplication: (id) => set((s) => ({ applications: s.applications.filter((a) => a.id !== id) })),
      hasApplied: (pid) => state.applications.some((a) => a.propertyId === pid && a.applicantId === CURRENT_TENANT_ID),

      sendMessage: (threadId, from, text) => {
        set((s) => ({
          threads: s.threads.map((t) =>
            t.id === threadId
              ? {
                  ...t,
                  messages: [...t.messages, { id: uid("m"), from, text, at: new Date().toISOString() }],
                }
              : t,
          ),
        }));
        scheduleReply(threadId, from);
      },
      startThread: (propertyId, text) => {
        const existing = state.threads.find((t) => t.propertyId === propertyId && t.tenantId === CURRENT_TENANT_ID);
        const property = state.properties.find((p) => p.id === propertyId);
        if (existing) {
          if (text) {
            set((s) => ({
              threads: s.threads.map((t) =>
                t.id === existing.id
                  ? { ...t, messages: [...t.messages, { id: uid("m"), from: "tenant", text, at: new Date().toISOString() }] }
                  : t,
              ),
            }));
            scheduleReply(existing.id, "tenant");
          }
          return existing.id;
        }
        const id = uid("t");
        set((s) => ({
          threads: [
            {
              id,
              tenantId: CURRENT_TENANT_ID,
              tenantName: s.profile.name,
              tenantAvatar: AVATARS.f2,
              landlordId: property?.landlordId ?? landlords[0].id,
              propertyId,
              unreadFor: "landlord",
              messages: text ? [{ id: uid("m"), from: "tenant", text, at: new Date().toISOString() }] : [],
            },
            ...s.threads,
          ],
        }));
        if (text) scheduleReply(id, "tenant");
        return id;
      },
      markRead: (threadId, who) =>
        setState((s) => {
          const t = s.threads.find((x) => x.id === threadId);
          if (!t || t.unreadFor !== who) return s;
          return { ...s, threads: s.threads.map((x) => (x.id === threadId ? { ...x, unreadFor: null } : x)) };
        }),

      submitMaintenance: (r) =>
        set((s) => ({
          maintenance: [
            {
              ...r,
              id: uid("r"),
              tenantId: CURRENT_TENANT_ID,
              tenantName: s.profile.name,
              status: "Open",
              createdAt: new Date().toISOString(),
            },
            ...s.maintenance,
          ],
        })),
      setMaintenanceStatus: (id, status) =>
        set((s) => ({ maintenance: s.maintenance.map((m) => (m.id === id ? { ...m, status } : m)) })),

      requestInspection: (propertyId, date, time) =>
        set((s) => ({
          inspections: [{ id: uid("i"), propertyId, date, time, createdAt: new Date().toISOString() }, ...s.inspections],
        })),

      payRent: (p) =>
        set((s) => ({
          payments: [{ ...p, id: uid("pay"), date: new Date().toISOString().slice(0, 10), status: "Paid" }, ...s.payments],
        })),
      updateProfile: (p) => set((s) => ({ profile: { ...s.profile, ...p } })),
      resetDemo: () => {
        setState(initialState());
        toast("Demo data has been reset", "info");
      },
      toast,
    };
  }, [state, hydrated, toast]);

  return (
    <StoreContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              className="pointer-events-auto flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm text-white shadow-xl"
              role="status"
            >
              {t.tone === "success" ? (
                <CheckCircle2 className="h-4 w-4 text-brand" />
              ) : (
                <Info className="h-4 w-4 text-brand" />
              )}
              <span>{t.message}</span>
              <button
                aria-label="Dismiss"
                onClick={() => setToasts((all) => all.filter((x) => x.id !== t.id))}
                className="ml-1 text-white/50 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export const getLandlord = (id: string) => landlords.find((l) => l.id === id) ?? landlords[0];
