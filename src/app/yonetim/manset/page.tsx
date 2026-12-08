import Link from "next/link";
import type { Metadata } from "next";
import { setHeadline, toggleEditorsPick } from "@/app/actions/admin";
import { ActionButton } from "@/components/admin/action-form";
import { CoverImage, EmptyState, Notice } from "@/components/ui";
import { requireRole } from "@/lib/auth";
import { formatCompact, formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Manşet ve seçki" };

interface Row {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string | null;
  published_at: string;
  view_count: number;
  is_headline: boolean;
  is_editors_pick: boolean;
  category: { name: string; slug: string } | null;
}

export default async function HeadlinePage() {
  const { supabase } = await requireRole(["admin", "editor"], "/yonetim/manset");
  const { data } = await supabase
    .from("articles")
    .select("id, title, slug, excerpt, cover_image, published_at, view_count, is_headline, is_editors_pick, category:categories!articles_category_id_fkey(name, slug)")
    .in("status", ["published", "scheduled"])
    .lte("published_at", new Date().toISOString())
    .order("published_at", { ascending: false })
    .limit(80);
  const rows = (data ?? []) as unknown as Row[];
  const headline = rows.find((r) => r.is_headline) ?? null;
  const picks = rows.filter((r) => r.is_editors_pick);

  return (
    <div className="space-y-10">
      <header>
        <p className="kicker">Yayın</p>
        <h1 className="display-l mt-2">Manşet ve editörün seçimi</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-3">
          Ana sayfanın en üstündeki büyük yazı manşettir; aynı anda tek bir manşet olabilir. Manşet seçilmezse en yeni “editörün seçimi”
          yazısı kullanılır. Editörün seçimi işaretli yazılar ana sayfadaki seçki alanında listelenir.
        </p>
      </header>

      <section className="border border-ink p-5 sm:p-6">
        <p className="kicker">Şu anki manşet</p>
        {headline ? (
          <div className="mt-4 grid gap-5 sm:grid-cols-[14rem_1fr]">
            <CoverImage src={headline.cover_image} alt="" ratio="16/10" sizes="224px" />
            <div>
              <p className="text-xs text-ink-3">{headline.category?.name}</p>
              <p className="title-m mt-1">{headline.title}</p>
              <p className="mt-2 line-clamp-2 text-sm text-ink-2">{headline.excerpt}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={`/yonetim/makaleler/${headline.id}`} className="btn btn-ghost btn-sm">
                  Düzenle
                </Link>
                <ActionButton action={setHeadline} fields={{ id: "" }} confirm="Manşet kaldırılsın mı?" className="btn btn-quiet btn-sm">
                  Manşeti kaldır
                </ActionButton>
              </div>
            </div>
          </div>
        ) : (
          <Notice className="mt-4">Manşet seçilmemiş. Ana sayfa en yeni editör seçimini manşet olarak gösteriyor.</Notice>
        )}
      </section>

      <p className="text-sm text-ink-2">
        Editörün seçimi: <strong>{picks.length}</strong> yazı · ana sayfada en yeni dördü gösterilir.
      </p>

      {rows.length === 0 ? (
        <EmptyState title="Yayında yazı yok" />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[44rem] text-sm">
            <thead>
              <tr className="border-b border-ink text-left text-[0.7rem] uppercase tracking-[0.12em] text-ink-3">
                <th className="py-2.5 pr-4 font-semibold">Yazı</th>
                <th className="py-2.5 pr-4 font-semibold">Yayın</th>
                <th className="py-2.5 pr-4 text-right font-semibold">Okunma</th>
                <th className="py-2.5 text-right font-semibold">Ana sayfa</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((a) => (
                <tr key={a.id} className="border-b border-rule">
                  <td className="py-3 pr-4">
                    <Link href={`/${a.category?.slug}/${a.slug}`} target="_blank" className="font-medium hover:underline">
                      {a.title}
                    </Link>
                    <span className="block text-xs text-ink-3">{a.category?.name}</span>
                  </td>
                  <td className="whitespace-nowrap py-3 pr-4 text-xs text-ink-3">{formatDate(a.published_at)}</td>
                  <td className="py-3 pr-4 text-right tabular-nums">{formatCompact(a.view_count)}</td>
                  <td className="py-2 text-right">
                    <div className="flex flex-wrap justify-end gap-1">
                      {a.is_headline ? (
                        <span className="btn btn-sm pointer-events-none border-bronze text-bronze">Manşette</span>
                      ) : (
                        <ActionButton action={setHeadline} fields={{ id: a.id }} className="btn btn-quiet btn-sm">
                          Manşete al
                        </ActionButton>
                      )}
                      <ActionButton
                        action={toggleEditorsPick}
                        fields={{ id: a.id, value: a.is_editors_pick ? "0" : "1" }}
                        className={a.is_editors_pick ? "btn btn-ghost btn-sm" : "btn btn-quiet btn-sm"}
                      >
                        {a.is_editors_pick ? "★ Seçkide" : "☆ Seçkiye ekle"}
                      </ActionButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
