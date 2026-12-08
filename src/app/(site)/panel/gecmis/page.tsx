import type { Metadata } from "next";
import { HistoryList } from "@/components/panel/library-lists";
import { requireSession } from "@/lib/auth";
import { getReadingHistory } from "@/lib/data/profiles";

export const metadata: Metadata = { title: "Okuma geçmişi" };

export default async function HistoryPage() {
  const { supabase, user } = await requireSession("/panel/gecmis");
  const items = await getReadingHistory(supabase, user.id, 200);
  return (
    <div>
      <p className="kicker">Kütüphane</p>
      <h1 className="display-l mt-3">Okuma geçmişi</h1>
      <p className="mt-3 max-w-xl text-ink-2">
        Okuduğunuz yazılar ve ilerleme durumunuz. Kişiselleştirilmiş öneriler bu geçmişe dayanır; dilediğiniz zaman silebilirsiniz.
      </p>
      <div className="mt-10">
        <HistoryList userId={user.id} initial={items} />
      </div>
    </div>
  );
}
