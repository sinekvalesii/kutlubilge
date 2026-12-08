import type { Metadata } from "next";
import { SavedList } from "@/components/panel/library-lists";
import { requireSession } from "@/lib/auth";
import { getBookmarkedArticles } from "@/lib/data/profiles";

export const metadata: Metadata = { title: "Okuma listem" };

export default async function ReadingListPage() {
  const { supabase, user } = await requireSession("/panel/okuma-listesi");
  const items = await getBookmarkedArticles(supabase, user.id, 200);
  return (
    <div>
      <p className="kicker">Kütüphane</p>
      <h1 className="display-l mt-3">Okuma listem</h1>
      <p className="mt-3 max-w-xl text-ink-2">Sonra okumak üzere kaydettiğiniz yazılar. Liste yalnızca size görünür.</p>
      <div className="mt-10">
        <SavedList userId={user.id} initial={items} />
      </div>
    </div>
  );
}
