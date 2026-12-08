"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IconTrash } from "@/components/icons";
import { useToast } from "@/components/providers";
import { Avatar, EmptyState } from "@/components/ui";
import { formatDateTime, formatRelative } from "@/lib/format";
import { describeNotification, notificationHref } from "@/lib/notifications";
import { getBrowserClient } from "@/lib/supabase/client";
import type { NotificationItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function NotificationList({ userId, initial }: { userId: string; initial: NotificationItem[] }) {
  const toast = useToast();
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const unread = items.filter((n) => !n.is_read).length;
  const shown = filter === "unread" ? items.filter((n) => !n.is_read) : items;

  const markAll = async () => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    const { error } = await supabase.from("notifications").update({ is_read: true }).eq("recipient_id", userId).eq("is_read", false);
    if (error) return toast("Bildirimler güncellenemedi.", "error");
    setItems((list) => list.map((n) => ({ ...n, is_read: true })));
    router.refresh();
  };

  const open = async (n: NotificationItem) => {
    if (n.is_read) return;
    const supabase = getBrowserClient();
    setItems((list) => list.map((x) => (x.id === n.id ? { ...x, is_read: true } : x)));
    await supabase?.from("notifications").update({ is_read: true }).eq("id", n.id);
  };

  const remove = async (id: string) => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    setItems((list) => list.filter((n) => n.id !== id));
    const { error } = await supabase.from("notifications").delete().eq("id", id);
    if (error) toast("Bildirim silinemedi.", "error");
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink pb-3">
        <div className="flex gap-2" role="group" aria-label="Süzgeç">
          <button type="button" className="chip" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
            Tümü
          </button>
          <button type="button" className="chip" aria-pressed={filter === "unread"} onClick={() => setFilter("unread")}>
            Okunmamış {unread > 0 && `(${unread})`}
          </button>
        </div>
        {unread > 0 && (
          <button type="button" onClick={() => void markAll()} className="text-sm font-semibold text-bronze hover:text-ink">
            Tümünü okundu say
          </button>
        )}
      </div>
      {shown.length === 0 ? (
        <EmptyState title={filter === "unread" ? "Okunmamış bildiriminiz yok" : "Henüz bildiriminiz yok"} className="mt-8">
          Biri sizi takip ettiğinde, yazınızı ya da paylaşımınızı beğendiğinde veya yanıtladığında burada görürsünüz.
        </EmptyState>
      ) : (
        <ul>
          {shown.map((n) => (
            <li key={n.id} className="group flex items-start gap-3 border-b border-rule">
              <Link
                href={notificationHref(n)}
                onClick={() => void open(n)}
                className={cn("flex min-w-0 flex-1 gap-3 py-4 text-[0.95rem]", !n.is_read && "font-medium")}
              >
                <Avatar src={n.actor?.avatar_url} name={n.actor?.full_name} size={38} />
                <span className="min-w-0 flex-1">
                  <span className={n.is_read ? "text-ink-2" : "text-ink"}>{describeNotification(n)}</span>
                  <time dateTime={n.created_at} title={formatDateTime(n.created_at)} className="mt-0.5 block text-xs font-normal text-ink-3">
                    {formatRelative(n.created_at)}
                  </time>
                </span>
                {!n.is_read && <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-bronze" aria-label="Okunmadı" />}
              </Link>
              <button
                type="button"
                onClick={() => void remove(n.id)}
                className="mt-3 grid h-9 w-9 shrink-0 place-items-center text-ink-3 opacity-60 hover:text-danger group-hover:opacity-100"
                aria-label="Bildirimi sil"
              >
                <IconTrash size={15} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
