import type { Metadata } from "next";
import { NotificationList } from "@/components/panel/notification-list";
import { requireSession } from "@/lib/auth";
import { NOTIFICATION_SELECT } from "@/lib/notifications";
import type { NotificationItem } from "@/lib/types";

export const metadata: Metadata = { title: "Bildirimler" };

export default async function NotificationsPage() {
  const { supabase, user } = await requireSession("/panel/bildirimler");
  const { data } = await supabase
    .from("notifications")
    .select(NOTIFICATION_SELECT)
    .eq("recipient_id", user.id)
    .order("created_at", { ascending: false })
    .limit(100);
  return (
    <div>
      <p className="kicker">Etkileşimler</p>
      <h1 className="display-l mt-3">Bildirimler</h1>
      <p className="mt-3 max-w-xl text-ink-2">Yeni bildirimler sitede gezinirken anlık olarak da gösterilir. Son 100 bildirim listelenir.</p>
      <div className="mt-10">
        <NotificationList userId={user.id} initial={(data ?? []) as unknown as NotificationItem[]} />
      </div>
    </div>
  );
}
