"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, MessageSquare, Search, Send } from "lucide-react";
import { useStore, getLandlord } from "@/lib/store";
import { CURRENT_LANDLORD_ID, CURRENT_TENANT_ID } from "@/lib/data";
import { cn, timeAgo } from "@/lib/utils";
import { EmptyState } from "../EmptyState";

export function Messages({ role }: { role: "tenant" | "landlord" }) {
  const sp = useSearchParams();
  const { threads, sendMessage, markRead, getProperty } = useStore();
  const mine = useMemo(
    () =>
      threads
        .filter((t) => (role === "tenant" ? t.tenantId === CURRENT_TENANT_ID : t.landlordId === CURRENT_LANDLORD_ID))
        .sort((a, b) => +new Date(b.messages.at(-1)?.at ?? 0) - +new Date(a.messages.at(-1)?.at ?? 0)),
    [threads, role],
  );
  const [activeId, setActiveId] = useState<string | null>(sp.get("thread"));
  const [mobileShowChat, setMobileShowChat] = useState(!!sp.get("thread"));
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const active = mine.find((t) => t.id === activeId) ?? mine[0];

  useEffect(() => {
    if (active) markRead(active.id, role);
  }, [active, markRead, role]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [active?.messages.length, active?.id]);

  const counterpart = (t: (typeof mine)[number]) => {
    if (role === "tenant") {
      const l = getLandlord(t.landlordId);
      return { name: l.name, avatar: l.avatar };
    }
    return { name: t.tenantName, avatar: t.tenantAvatar };
  };

  const visible = mine.filter((t) => {
    if (!filter) return true;
    const c = counterpart(t);
    const p = getProperty(t.propertyId);
    return `${c.name} ${p?.title ?? ""}`.toLowerCase().includes(filter.toLowerCase());
  });

  if (mine.length === 0) {
    return (
      <EmptyState
        icon={MessageSquare}
        title="No conversations yet"
        description={role === "tenant" ? "Contact a landlord from any apartment page to start a conversation." : "When tenants contact you, conversations will show up here."}
        action={role === "tenant" ? <Link href="/apartments" className="btn-dark">Browse apartments</Link> : undefined}
      />
    );
  }

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !active) return;
    sendMessage(active.id, role, text.trim());
    setText("");
  };

  const activeProperty = active ? getProperty(active.propertyId) : undefined;
  const lastMsg = active?.messages.at(-1);
  const awaitingReply = !!lastMsg && lastMsg.from === role && Date.now() - new Date(lastMsg.at).getTime() < 4000;

  return (
    <div className="grid h-[calc(100vh-12rem)] min-h-[520px] overflow-hidden rounded-[26px] border border-line grid-cols-[minmax(0,1fr)] md:grid-cols-[320px_minmax(0,1fr)]">
      {/* Thread list */}
      <div className={cn("flex min-h-0 flex-col border-r border-line bg-canvas/50", mobileShowChat && "hidden md:flex")}>
        <div className="border-b border-line p-4">
          <label className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5">
            <Search className="h-4 w-4 text-muted" />
            <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Search conversations" aria-label="Search conversations" className="w-full bg-transparent text-sm outline-none" />
          </label>
        </div>
        <ul className="flex-1 overflow-y-auto p-2">
          {visible.map((t) => {
            const c = counterpart(t);
            const last = t.messages.at(-1);
            const unread = t.unreadFor === role && t.id !== active?.id;
            return (
              <li key={t.id}>
                <button
                  onClick={() => {
                    setActiveId(t.id);
                    setMobileShowChat(true);
                  }}
                  className={cn("flex w-full items-start gap-3 rounded-2xl p-3 text-left transition", active?.id === t.id ? "bg-white shadow-sm" : "hover:bg-white/70")}
                >
                  <Image src={c.avatar} alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className={cn("truncate text-sm", unread ? "font-semibold" : "font-medium")}>{c.name}</p>
                      {last && <span className="shrink-0 text-[11px] text-muted">{timeAgo(last.at)}</span>}
                    </div>
                    <p className="truncate text-xs text-brand-dark">{getProperty(t.propertyId)?.title ?? "Listing"}</p>
                    <p className={cn("truncate text-xs", unread ? "text-ink" : "text-muted")}>{last?.text ?? "No messages yet"}</p>
                  </div>
                  {unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />}
                </button>
              </li>
            );
          })}
          {visible.length === 0 && <li className="p-6 text-center text-sm text-muted">No matches</li>}
        </ul>
      </div>

      {/* Conversation */}
      {active && (
        <div className={cn("flex min-h-0 flex-col", !mobileShowChat && "hidden md:flex")}>
          <div className="flex items-center gap-3 border-b border-line p-4">
            <button onClick={() => setMobileShowChat(false)} aria-label="Back to conversations" className="grid h-9 w-9 place-items-center rounded-full hover:bg-canvas md:hidden">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <Image src={counterpart(active).avatar} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{counterpart(active).name}</p>
              {activeProperty && (
                <Link href={`/apartments/${activeProperty.id}`} className="truncate text-xs text-muted hover:text-brand">
                  {activeProperty.title} · {activeProperty.neighborhood}
                </Link>
              )}
            </div>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto bg-white p-4 sm:p-6">
            {active.messages.length === 0 && <p className="py-10 text-center text-sm text-muted">Say hello 👋</p>}
            {active.messages.map((m) => {
              const mineMsg = m.from === role;
              return (
                <div key={m.id} className={cn("flex", mineMsg ? "justify-end" : "justify-start")}>
                  <div className={cn("max-w-[80%] rounded-3xl px-4 py-2.5 text-sm", mineMsg ? "rounded-br-md bg-ink text-white" : "rounded-bl-md bg-canvas text-ink")}>
                    <p className="leading-relaxed">{m.text}</p>
                    <p className={cn("mt-1 text-[10px]", mineMsg ? "text-white/50" : "text-muted")}>{timeAgo(m.at)}</p>
                  </div>
                </div>
              );
            })}
            {awaitingReply && (
              <div className="flex items-center gap-1 pl-2 text-xs text-muted" aria-live="polite">
                <span className="flex gap-0.5">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-faint" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-faint [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-faint [animation-delay:240ms]" />
                </span>
                typing
              </div>
            )}
            <div ref={endRef} />
          </div>
          <form onSubmit={send} className="flex items-center gap-2 border-t border-line p-3">
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message…" aria-label="Message" className="input rounded-full" />
            <button disabled={!text.trim()} aria-label="Send message" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white transition hover:bg-brand-dark disabled:opacity-40">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
