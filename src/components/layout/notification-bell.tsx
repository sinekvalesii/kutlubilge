"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { IconBell } from "@/components/icons";
import { useToast } from "@/components/providers";
import { Avatar } from "@/components/ui";
import { formatRelative } from "@/lib/format";
import { getBrowserClient } from "@/lib/supabase/client";
import { NOTIFICATION_SELECT, describeNotification, notificationHref } from "@/lib/notifications";
import type { NotificationItem } from "@/lib/types";

/** Anlık bildirimler: Supabase Realtime ile yeni kayıtları dinler. */
export function NotificationBell({ userId }: { userId: string }) {
  const toast = useToast();
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    const [{ data }, { count }] = await Promise.all([
      supabase
        .from("notifications")
        .select(NOTIFICATION_SELECT)
        .eq("recipient_id", userId)
        .order("created_at", { ascending: false })
        .limit(8),
      supabase
        .from("notifications")
        .select("id", { count: "exact", head: true })
        .eq("recipient_id", userId)
        .eq("is_read", false),
    ]);
    setItems((data ?? []) as unknown as NotificationItem[]);
    setUnread(count ?? 0);
  }, [userId]);

  useEffect(() => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
    const channel = supabase
      .channel(`bildirim-${userId}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "notifications", filter: `recipient_id=eq.${userId}` },
        async (payload) => {
          const { data } = await supabase
            .from("notifications")
            .select(NOTIFICATION_SELECT)
            .eq("id", (payload.new as { id: string }).id)
            .maybeSingle();
          if (data) {
            const n = data as unknown as NotificationItem;
            setItems((prev) => [n, ...prev].slice(0, 8));
            setUnread((u) => u + 1);
            toast(describeNotification(n), "default", notificationHref(n));
          }
        },
      )
      .subscribe();
    // Realtime kullanılamıyorsa (ör. yerel geliştirme) bir dakikada bir yenile
    const poll = window.setInterval(() => void load(), 60_000);
    return () => {
      window.clearInterval(poll);
      void supabase.removeChannel(channel);
    };
  }, [userId, load, toast]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const markAllRead = async () => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    await supabase.from("notifications").update({ is_read: true }).eq("recipient_id", userId).eq("is_read", false);
    setUnread(0);
    setItems((prev) => prev.map((n) => ({ ...n, is_read: true })));
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative grid h-10 w-10 place-items-center text-ink-2 hover:text-ink"
        aria-label={unread ? `Bildirimler, ${unread} okunmamış` : "Bildirimler"}
        aria-expanded={open}
      >
        <IconBell size={20} />
        {unread > 0 && (
          <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-bronze px-1 text-[0.6rem] font-bold leading-none text-paper">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-x-3 top-16 z-50 border border-ink bg-paper shadow-[0_20px_50px_-20px_rgb(0_0_0/0.35)] sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-96"
          >
            <div className="flex items-center justify-between border-b border-rule px-4 py-3">
              <p className="font-serif text-lg">Bildirimler</p>
              {unread > 0 && (
                <button type="button" onClick={markAllRead} className="text-xs font-semibold text-bronze hover:text-ink">
                  Tümünü okundu say
                </button>
              )}
            </div>
            <ul className="max-h-[60vh] overflow-y-auto">
              {items.length === 0 && <li className="px-4 py-8 text-center text-sm text-ink-3">Henüz bildiriminiz yok.</li>}
              {items.map((n) => (
                <li key={n.id}>
                  <Link
                    href={notificationHref(n)}
                    onClick={() => setOpen(false)}
                    className="flex gap-3 border-b border-rule px-4 py-3 text-sm hover:bg-paper-2"
                  >
                    <Avatar src={n.actor?.avatar_url} name={n.actor?.full_name} size={32} />
                    <span className="flex-1">
                      <span className={n.is_read ? "text-ink-2" : "font-medium text-ink"}>{describeNotification(n)}</span>
                      <span className="mt-0.5 block text-xs text-ink-3">{formatRelative(n.created_at)}</span>
                    </span>
                    {!n.is_read && <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-bronze" aria-label="Okunmadı" />}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/panel/bildirimler"
              onClick={() => setOpen(false)}
              className="block px-4 py-3 text-center text-xs font-semibold text-ink-2 hover:text-ink"
            >
              Tüm bildirimler
            </Link>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
