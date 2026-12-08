import Link from "next/link";
import type { Metadata } from "next";
import { StoryCard, StoryRow } from "@/components/article-cards";
import { IconArrowRight } from "@/components/icons";
import { Avatar, CoverImage, EmptyState, Notice, SectionHeading } from "@/components/ui";
import { requireSession } from "@/lib/auth";
import { LIST_SELECT, mapListRows } from "@/lib/data/articles";
import { getBookmarkedArticles, getProfileStats, getReadingHistory } from "@/lib/data/profiles";
import { formatCompact, formatRelative, greeting } from "@/lib/format";
import { NOTIFICATION_SELECT, describeNotification, notificationHref } from "@/lib/notifications";
import { ROLE_LABELS, isStaff } from "@/lib/roles";
import type { NotificationItem } from "@/lib/types";
import { articlePath } from "@/lib/utils";

export const metadata: Metadata = { title: "Genel bakış" };

const NOTICES: Record<string, { tone: "success" | "danger" | "info"; text: string }> = {
  hosgeldin: { tone: "success", text: "Hesabınız oluşturuldu. Kutlu Bilge'ye hoş geldiniz!" },
  dogrulandi: { tone: "success", text: "E-posta adresiniz doğrulandı. Artık tüm üyelik özelliklerini kullanabilirsiniz." },
  sifre: { tone: "success", text: "Şifreniz güncellendi." },
  yetki: { tone: "danger", text: "Bu sayfayı görüntüleme yetkiniz yok. Yetki gerektiğini düşünüyorsanız editörlerle iletişime geçin." },
};

export default async function PanelHome({
  searchParams,
}: {
  searchParams: Promise<{ hosgeldin?: string; dogrulandi?: string; sifre?: string; yetki?: string }>;
}) {
  const sp = await searchParams;
  const { supabase, user, profile } = await requireSession("/panel");

  const [stats, bookmarkCount, readCount, likeCount, history, bookmarks, recommended, notifications] = await Promise.all([
    getProfileStats(supabase, user.id),
    supabase.from("bookmarks").select("article_id", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("reading_history").select("article_id", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("likes").select("id", { count: "exact", head: true }).eq("user_id", user.id).not("article_id", "is", null),
    getReadingHistory(supabase, user.id, 12),
    getBookmarkedArticles(supabase, user.id, 4),
    supabase.rpc("recommended_articles", { p_limit: 6 }).select(LIST_SELECT),
    supabase.from("notifications").select(NOTIFICATION_SELECT).eq("recipient_id", user.id).order("created_at", { ascending: false }).limit(5),
  ]);

  const continueReading = history.filter((h) => h.progress >= 5 && h.progress < 90).slice(0, 3);
  const recs = mapListRows(recommended.data as unknown as unknown[] | null);
  const notes = (notifications.data ?? []) as unknown as NotificationItem[];
  const notice =
    (sp.hosgeldin && NOTICES.hosgeldin) ||
    (sp.dogrulandi && NOTICES.dogrulandi) ||
    (sp.sifre && NOTICES.sifre) ||
    (sp.yetki && NOTICES.yetki) ||
    null;
  const incomplete = !profile.bio || !profile.avatar_url || profile.interests.length === 0;
  const firstName = profile.full_name.split(" ")[0];

  const tiles = [
    { label: "Okuma listesi", value: bookmarkCount.count ?? 0, href: "/panel/okuma-listesi" },
    { label: "Okunan yazı", value: readCount.count ?? 0, href: "/panel/gecmis" },
    { label: "Beğeni", value: likeCount.count ?? 0, href: `/uye/${profile.username}?sekme=begeniler` },
    { label: "Takipçi", value: stats.followers, href: `/uye/${profile.username}?sekme=takipciler` },
  ];

  return (
    <div className="space-y-14">
      <header>
        <p className="kicker">Kontrol paneli</p>
        <h1 className="display-l mt-3">
          {greeting()}, {firstName}.
        </h1>
        {notice && (
          <Notice tone={notice.tone} className="mt-6">
            {notice.text}
          </Notice>
        )}
      </header>

      <ul className="grid grid-cols-2 gap-px border-y border-ink bg-rule sm:grid-cols-4">
        {tiles.map((t) => (
          <li key={t.label} className="bg-paper">
            <Link href={t.href} className="group block px-4 py-5 sm:px-6">
              <span className="block font-serif text-[2.3rem] leading-none tabular-nums group-hover:text-bronze">{formatCompact(t.value)}</span>
              <span className="mt-2 block text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink-3">{t.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      {incomplete && (
        <section className="flex flex-col gap-4 border border-rule bg-paper-2/60 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-xl">Profilinizi tamamlayın</p>
            <p className="mt-1 text-sm text-ink-3">
              Fotoğraf, kısa bir biyografi ve ilgi alanları ekleyin; önerilerimiz de ilgi alanlarınıza göre şekillensin.
            </p>
          </div>
          <Link href="/panel/profil" className="btn btn-primary btn-sm shrink-0">
            Profili düzenle
          </Link>
        </section>
      )}

      {isStaff(profile.role) && (
        <section className="band-night flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="kicker">{ROLE_LABELS[profile.role]} hesabı</p>
            <p className="mt-2 font-serif text-xl">Yazılarınızı ve yayın akışını yönetim panelinden yönetin.</p>
          </div>
          <Link href="/yonetim" className="btn btn-ghost btn-sm shrink-0">
            Yönetim paneli
          </Link>
        </section>
      )}

      {continueReading.length > 0 && (
        <section>
          <SectionHeading title="Kaldığınız yerden devam edin" href="/panel/gecmis" linkLabel="Okuma geçmişi" />
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {continueReading.map(({ article: a, progress }) => (
              <li key={a.id}>
                <Link href={articlePath(a.category.slug, a.slug)} className="group block">
                  <CoverImage src={a.cover_image} alt="" ratio="16/9" sizes="(min-width:768px) 30vw, 100vw" />
                  <p className="kicker mt-3">{a.category.name}</p>
                  <p className="title-s mt-1.5 group-hover:underline">{a.title}</p>
                  <div className="mt-3 flex items-center gap-3" aria-label={`Yüzde ${progress} okundu`}>
                    <span className="h-1 flex-1 bg-rule">
                      <span className="block h-full bg-bronze" style={{ width: `${progress}%` }} />
                    </span>
                    <span className="text-xs tabular-nums text-ink-3">%{progress}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <SectionHeading title="Size önerilenler" lede="Okuma geçmişiniz, beğenileriniz ve ilgi alanlarınıza göre seçildi." href="/kesfet" linkLabel="Keşfet" />
        {recs.length === 0 ? (
          <EmptyState title="Öneriler hazırlanıyor" className="mt-6">
            Birkaç yazı okudukça ve beğendikçe önerileriniz kişiselleşecek.
          </EmptyState>
        ) : (
          <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {recs.map((a) => (
              <StoryCard key={a.id} a={a} size="sm" showExcerpt={false} />
            ))}
          </div>
        )}
      </section>

      <div className="grid gap-12 lg:grid-cols-2">
        <section>
          <SectionHeading title="Okuma listem" href="/panel/okuma-listesi" linkLabel="Tümü" />
          {bookmarks.length === 0 ? (
            <p className="mt-6 text-sm text-ink-3">
              Henüz kayıtlı yazınız yok. Yazılardaki “Kaydet” düğmesiyle listenizi oluşturun.
            </p>
          ) : (
            <div className="mt-6 space-y-6">
              {bookmarks.map((a) => (
                <StoryRow key={a.id} a={a} />
              ))}
            </div>
          )}
        </section>

        <section>
          <SectionHeading title="Son bildirimler" href="/panel/bildirimler" linkLabel="Tümü" />
          {notes.length === 0 ? (
            <p className="mt-6 text-sm text-ink-3">Henüz bildiriminiz yok.</p>
          ) : (
            <ul className="mt-4">
              {notes.map((n) => (
                <li key={n.id}>
                  <Link href={notificationHref(n)} className="flex gap-3 border-b border-rule py-3.5 text-sm hover:bg-paper-2/60">
                    <Avatar src={n.actor?.avatar_url} name={n.actor?.full_name} size={32} />
                    <span className="flex-1">
                      <span className={n.is_read ? "text-ink-2" : "font-medium"}>{describeNotification(n)}</span>
                      <span className="mt-0.5 block text-xs text-ink-3">{formatRelative(n.created_at)}</span>
                    </span>
                    <IconArrowRight size={15} className="mt-1 text-ink-3" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
