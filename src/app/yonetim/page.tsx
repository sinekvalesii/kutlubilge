import Link from "next/link";
import type { Metadata } from "next";
import { StatusBadge } from "@/components/admin/action-form";
import { BarList, ColumnChart } from "@/components/admin/charts";
import { IconArrowRight, IconPlus } from "@/components/icons";
import { EmptyState, Notice } from "@/components/ui";
import { requireRole } from "@/lib/auth";
import { formatCompact, formatDateShort, formatDateTime, formatNumber, formatRelative } from "@/lib/format";
import { isEditor } from "@/lib/roles";
import type { ArticleStatus } from "@/lib/types";

export const metadata: Metadata = { title: "Genel bakış" };

interface SiteStats {
  articles_published: number;
  articles_scheduled: number;
  articles_draft: number;
  articles_review: number;
  users_total: number;
  users_30d: number;
  views_total: number;
  likes_total: number;
  comments_total: number;
  posts_total: number;
  subscribers_active: number;
  top_articles: Array<{ id: string; title: string; slug: string; category_slug: string; view_count: number; like_count: number; comment_count: number }>;
  views_by_category: Array<{ name: string; slug: string; views: number; articles: number }>;
  signups_by_day: Array<{ day: string; n: number }>;
}

interface ArticleRow {
  id: string;
  title: string;
  status: ArticleStatus;
  published_at: string | null;
  updated_at: string;
  view_count: number;
  like_count: number;
  comment_count: number;
  author: { full_name: string } | null;
}

function Tile({ label, value, hint, href }: { label: string; value: number; hint?: string; href?: string }) {
  const body = (
    <>
      <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-3">{label}</span>
      <span className="mt-2 block text-[2rem] font-semibold leading-none">{formatCompact(value)}</span>
      {hint && <span className="mt-2 block text-xs text-ink-3">{hint}</span>}
    </>
  );
  return (
    <li className="bg-paper">
      {href ? (
        <Link href={href} className="block h-full px-5 py-5 hover:bg-paper-2">
          {body}
        </Link>
      ) : (
        <div className="px-5 py-5">{body}</div>
      )}
    </li>
  );
}

function last30Days(rows: Array<{ day: string; n: number }>) {
  const byDay = new Map(rows.map((r) => [r.day.slice(0, 10), r.n]));
  const out: Array<{ label: string; value: number }> = [];
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - i));
    const key = d.toISOString().slice(0, 10);
    out.push({ label: formatDateShort(d), value: byDay.get(key) ?? 0 });
  }
  return out;
}

const ROW_SELECT: string =
  "id, title, status, published_at, updated_at, view_count, like_count, comment_count, author:profiles!articles_author_id_fkey(full_name)";

export default async function AdminHome() {
  const { supabase, user, profile } = await requireRole(["admin", "editor", "yazar"], "/yonetim");
  const editor = isEditor(profile.role);
  const firstName = profile.full_name.split(" ")[0];

  if (!editor) {
    const { data } = await supabase.from("articles").select(ROW_SELECT).eq("author_id", user.id).order("updated_at", { ascending: false }).limit(50);
    const mine = (data ?? []) as unknown as ArticleRow[];
    const count = (s: ArticleStatus[]) => mine.filter((a) => s.includes(a.status)).length;
    const views = mine.reduce((sum, a) => sum + Number(a.view_count), 0);
    return (
      <div className="space-y-10">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker">Yazar masası</p>
            <h1 className="display-l mt-2">Merhaba {firstName}</h1>
          </div>
          <Link href="/yonetim/makaleler/yeni" className="btn btn-primary btn-sm">
            <IconPlus size={16} /> Yeni yazı
          </Link>
        </header>
        <Notice>
          Yazar olarak taslak oluşturabilir ve yazılarınızı incelemeye gönderebilirsiniz. Yayımlama kararı editörlerindir; yayımlanan
          yazılarınızda değişiklik için editörlerle iletişime geçin.
        </Notice>
        <ul className="grid grid-cols-2 gap-px border border-rule bg-rule lg:grid-cols-4">
          <Tile label="Taslak" value={count(["draft"])} href="/yonetim/makaleler?durum=draft" />
          <Tile label="İncelemede" value={count(["review"])} href="/yonetim/makaleler?durum=review" />
          <Tile label="Yayında" value={count(["published", "scheduled"])} href="/yonetim/makaleler?durum=published" />
          <Tile label="Toplam okunma" value={views} />
        </ul>
        <ArticleTable rows={mine.slice(0, 10)} title="Son düzenlenen yazılarınız" />
      </div>
    );
  }

  const [statsRes, reviewRes, scheduledRes] = await Promise.all([
    supabase.rpc("site_stats"),
    supabase.from("articles").select(ROW_SELECT).eq("status", "review").order("updated_at", { ascending: false }).limit(8),
    supabase
      .from("articles")
      .select(ROW_SELECT)
      .in("status", ["published", "scheduled"])
      .gt("published_at", new Date().toISOString())
      .order("published_at", { ascending: true })
      .limit(8),
  ]);
  const stats = statsRes.data as SiteStats | null;
  if (!stats) {
    return <Notice tone="danger">İstatistikler yüklenemedi. Veritabanı fonksiyonlarının kurulduğundan emin olun.</Notice>;
  }
  const review = (reviewRes.data ?? []) as unknown as ArticleRow[];
  const scheduled = (scheduledRes.data ?? []) as unknown as ArticleRow[];
  const signups = last30Days(stats.signups_by_day ?? []);

  return (
    <div className="space-y-12">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="kicker">Yayın masası</p>
          <h1 className="display-l mt-2">Genel bakış</h1>
        </div>
        <Link href="/yonetim/makaleler/yeni" className="btn btn-primary btn-sm">
          <IconPlus size={16} /> Yeni yazı
        </Link>
      </header>

      <ul className="grid grid-cols-2 gap-px border border-rule bg-rule md:grid-cols-3 xl:grid-cols-6">
        <Tile label="Yayındaki yazı" value={stats.articles_published} href="/yonetim/makaleler?durum=published" />
        <Tile label="İncelemede" value={stats.articles_review} href="/yonetim/makaleler?durum=review" />
        <Tile label="Taslak" value={stats.articles_draft} href="/yonetim/makaleler?durum=draft" />
        <Tile label="Toplam okunma" value={Number(stats.views_total)} />
        <Tile label="Üye" value={stats.users_total} hint={`Son 30 günde +${formatNumber(stats.users_30d)}`} href={profile.role === "admin" ? "/yonetim/kullanicilar" : undefined} />
        <Tile label="Bülten abonesi" value={stats.subscribers_active} href="/yonetim/bulten" />
      </ul>

      <div className="grid gap-10 xl:grid-cols-2">
        <section aria-labelledby="kayitlar" className="border-t border-ink pt-4">
          <h2 id="kayitlar" className="font-serif text-xl">
            Yeni üyeler <span className="text-sm text-ink-3">· son 30 gün</span>
          </h2>
          <div className="mt-5">
            <ColumnChart data={signups} caption="Son 30 günde günlük yeni üye sayısı" unit="üye" />
          </div>
        </section>
        <section aria-labelledby="kategori-okunma" className="border-t border-ink pt-4">
          <h2 id="kategori-okunma" className="font-serif text-xl">
            Kategorilere göre okunma
          </h2>
          <div className="mt-5">
            {stats.views_by_category.length === 0 ? (
              <p className="text-sm text-ink-3">Henüz veri yok.</p>
            ) : (
              <BarList
                data={stats.views_by_category.map((c) => ({ label: c.name, value: Number(c.views), detail: `${c.articles} yazı` }))}
                caption="Kategorilere göre toplam okunma"
                unit="okunma"
              />
            )}
          </div>
        </section>
      </div>

      <div className="grid gap-10 xl:grid-cols-2">
        <ArticleTable rows={review} title="İnceleme bekleyenler" empty="İnceleme bekleyen yazı yok." showAuthor />
        <ArticleTable rows={scheduled} title="Zamanlanmış yayınlar" empty="Zamanlanmış yazı yok." showAuthor dateField="published_at" />
      </div>

      <section aria-labelledby="en-cok" className="border-t border-ink pt-4">
        <h2 id="en-cok" className="font-serif text-xl">
          En çok okunanlar
        </h2>
        {stats.top_articles.length === 0 ? (
          <EmptyState title="Henüz okunma verisi yok" className="mt-4" />
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[36rem] text-sm">
              <thead>
                <tr className="border-b border-ink text-left text-[0.7rem] uppercase tracking-[0.12em] text-ink-3">
                  <th className="py-2 pr-4 font-semibold">#</th>
                  <th className="py-2 pr-4 font-semibold">Yazı</th>
                  <th className="py-2 pr-4 text-right font-semibold">Okunma</th>
                  <th className="py-2 pr-4 text-right font-semibold">Beğeni</th>
                  <th className="py-2 text-right font-semibold">Yorum</th>
                </tr>
              </thead>
              <tbody>
                {stats.top_articles.map((a, i) => (
                  <tr key={a.id} className="border-b border-rule">
                    <td className="py-2.5 pr-4 tabular-nums text-ink-3">{i + 1}</td>
                    <td className="py-2.5 pr-4">
                      <Link href={`/${a.category_slug}/${a.slug}`} className="hover:underline">
                        {a.title}
                      </Link>
                    </td>
                    <td className="py-2.5 pr-4 text-right tabular-nums">{formatNumber(a.view_count)}</td>
                    <td className="py-2.5 pr-4 text-right tabular-nums">{formatNumber(a.like_count)}</td>
                    <td className="py-2.5 text-right tabular-nums">{formatNumber(a.comment_count)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="text-xs text-ink-3">
        Toplam {formatNumber(stats.likes_total)} beğeni · {formatNumber(stats.comments_total)} yorum · {formatNumber(stats.posts_total)} topluluk
        paylaşımı · {formatNumber(stats.articles_scheduled)} zamanlanmış yazı
      </p>
    </div>
  );
}

function ArticleTable({
  rows,
  title,
  empty = "Kayıt yok.",
  showAuthor,
  dateField = "updated_at",
}: {
  rows: ArticleRow[];
  title: string;
  empty?: string;
  showAuthor?: boolean;
  dateField?: "updated_at" | "published_at";
}) {
  return (
    <section className="border-t border-ink pt-4">
      <h2 className="font-serif text-xl">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-ink-3">{empty}</p>
      ) : (
        <ul className="mt-3">
          {rows.map((a) => (
            <li key={a.id}>
              <Link href={`/yonetim/makaleler/${a.id}`} className="group flex items-center gap-4 border-b border-rule py-3 hover:bg-paper-2/60">
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium group-hover:underline">{a.title}</span>
                  <span className="mt-0.5 block text-xs text-ink-3">
                    {showAuthor && a.author ? `${a.author.full_name} · ` : ""}
                    {dateField === "published_at" ? formatDateTime(a.published_at) : formatRelative(a.updated_at)}
                  </span>
                </span>
                <StatusBadge status={a.status} />
                <IconArrowRight size={15} className="text-ink-3" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
