import Link from "next/link";
import type { Metadata } from "next";
import { Composer } from "@/components/community/composer";
import { PostCard } from "@/components/community/post-card";
import { FollowButton } from "@/components/follow-button";
import { Avatar, EmptyState } from "@/components/ui";
import { getSession } from "@/lib/auth";
import { getFeed, getViewerPostLikes, type FeedTab } from "@/lib/data/posts";
import { getStaffProfiles } from "@/lib/data/profiles";
import { isSupabaseConfigured } from "@/lib/env";
import { ROLE_LABELS } from "@/lib/roles";
import { buildMetadata } from "@/lib/seo";
import { createPublicClient } from "@/lib/supabase/server";

export const metadata: Metadata = buildMetadata({
  title: "Topluluk",
  description:
    "Kutlu Bilge okurlarının kısa düşünceleri, okuma notları, keşifleri ve soruları. Fikirleri tartışın, kaynak paylaşın, yazarları takip edin.",
  path: "/topluluk",
});

const TABS: Array<{ id: FeedTab; label: string; hint: string }> = [
  { id: "one-cikanlar", label: "Öne çıkanlar", hint: "Etkileşim ve tazeliğe göre sıralanır" },
  { id: "en-yeni", label: "En yeni", hint: "Kronolojik akış" },
  { id: "takip", label: "Takip ettiklerim", hint: "Yalnızca takip ettiğiniz kişiler" },
];

const RULES = [
  "Fikirleri eleştirin, insanları değil.",
  "İddialarınızı mümkün olduğunca kaynakla destekleyin.",
  "Başkalarının emeğini paylaşırken kaynak gösterin.",
  "Reklam, spam ve nefret söylemi kaldırılır.",
];

export default async function CommunityPage({ searchParams }: { searchParams: Promise<{ sekme?: string; sayfa?: string }> }) {
  const sp = await searchParams;
  const tab: FeedTab = TABS.some((t) => t.id === sp.sekme) ? (sp.sekme as FeedTab) : "one-cikanlar";
  const page = Math.min(50, Math.max(1, Number.parseInt(sp.sayfa ?? "1", 10) || 1));

  const session = await getSession();
  const supabase = session?.supabase ?? (isSupabaseConfigured ? createPublicClient() : null);
  const [{ posts, hasMore }, staff] = await Promise.all([
    getFeed(supabase, tab, page, session?.user.id),
    getStaffProfiles(supabase, 5),
  ]);
  const liked = await getViewerPostLikes(supabase, session?.user.id, posts.map((p) => p.id));
  const href = (t: FeedTab, p = 1) => `/topluluk?sekme=${t}${p > 1 ? `&sayfa=${p}` : ""}`;

  return (
    <div className="container-kb py-10 sm:py-14">
      <header className="grid gap-6 border-b-[3px] border-double border-ink pb-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="kicker">Topluluk</p>
          <h1 className="display-l mt-3">Okurların defteri</h1>
          <p className="dek mt-3 max-w-2xl text-[1.2rem] leading-snug">
            Kısa düşünceler, okuma notları, keşifler ve iyi sorular. Okuduklarınızı tartışın; merak ettiklerinizi sorun.
          </p>
        </div>
        <p className="text-sm text-ink-3 lg:col-span-4 lg:text-right">
          Herkes okuyabilir; paylaşım ve yanıt için{" "}
          <Link href="/kayit" className="link-inline">
            üyelik
          </Link>{" "}
          gerekir.
        </p>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <nav aria-label="Akış" className="scrollbar-none -mx-1 mb-6 flex gap-2 overflow-x-auto px-1">
            {TABS.map((t) => (
              <Link key={t.id} href={href(t.id)} aria-current={tab === t.id ? "true" : undefined} className="chip" title={t.hint}>
                {t.label}
              </Link>
            ))}
          </nav>

          <Composer />

          <div className="mt-4">
            {tab === "takip" && !session ? (
              <EmptyState
                title="Takip akışınız burada görünecek"
                className="mt-6"
                action={
                  <Link href="/giris?next=/topluluk?sekme=takip" className="btn btn-primary btn-sm">
                    Giriş yap
                  </Link>
                }
              >
                Giriş yaptıktan sonra takip ettiğiniz yazarların ve okurların paylaşımlarını burada görürsünüz.
              </EmptyState>
            ) : posts.length === 0 ? (
              <EmptyState
                title={tab === "takip" ? "Takip ettiğiniz kimse henüz paylaşım yapmadı" : "Henüz paylaşım yok"}
                className="mt-6"
                action={
                  tab === "takip" ? (
                    <Link href={href("one-cikanlar")} className="btn btn-ghost btn-sm">
                      Öne çıkanlara göz atın
                    </Link>
                  ) : undefined
                }
              >
                {tab === "takip"
                  ? "Yazarları ve okurları takip ederek akışınızı oluşturun."
                  : "İlk düşünceyi, ilk soruyu siz paylaşın."}
              </EmptyState>
            ) : (
              <div>
                {posts.map((p) => (
                  <PostCard key={p.id} post={p} initiallyLiked={liked.has(p.id)} />
                ))}
              </div>
            )}
          </div>

          {(page > 1 || hasMore) && (
            <nav aria-label="Sayfalar" className="mt-8 flex items-center justify-between">
              {page > 1 ? (
                <Link href={href(tab, page - 1)} className="btn btn-ghost btn-sm" rel="prev">
                  ← Daha yeni
                </Link>
              ) : (
                <span />
              )}
              {hasMore && (
                <Link href={href(tab, page + 1)} className="btn btn-ghost btn-sm" rel="next">
                  Daha eski paylaşımlar →
                </Link>
              )}
            </nav>
          )}
        </div>

        <aside className="space-y-10 lg:col-span-4">
          <section aria-labelledby="ilkeler" className="border-t border-ink pt-4">
            <h2 id="ilkeler" className="kicker">
              Topluluk ilkeleri
            </h2>
            <ol className="mt-4 space-y-3">
              {RULES.map((r, i) => (
                <li key={r} className="flex gap-3 text-[0.95rem] leading-snug">
                  <span className="numeral w-5 shrink-0 text-lg leading-none">{i + 1}</span>
                  <span>{r}</span>
                </li>
              ))}
            </ol>
            <Link href="/yayin-ilkeleri" className="mt-4 inline-block text-sm text-ink-3 underline underline-offset-2 hover:text-ink">
              Yayın ilkelerimiz
            </Link>
          </section>

          {staff.length > 0 && (
            <section aria-labelledby="takip-oneri" className="border-t border-ink pt-4">
              <h2 id="takip-oneri" className="kicker">
                Yazarlar ve editörler
              </h2>
              <ul className="mt-4 space-y-4">
                {staff.map((p) => (
                  <li key={p.id} className="flex items-center gap-3">
                    <Link href={`/uye/${p.username}`} className="flex min-w-0 flex-1 items-center gap-3">
                      <Avatar src={p.avatar_url} name={p.full_name} size={40} />
                      <span className="min-w-0">
                        <span className="block truncate font-semibold leading-tight hover:underline">{p.full_name}</span>
                        <span className="block truncate text-xs text-ink-3">
                          @{p.username} · {p.is_system ? "Yayın kurulu" : ROLE_LABELS[p.role]}
                        </span>
                      </span>
                    </Link>
                    <FollowButton profileId={p.id} username={p.username} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="band-night relative overflow-hidden p-6">
            <p className="kicker">Okumaya devam</p>
            <p className="mt-3 font-serif text-[1.5rem] leading-tight">Tartışmaya kaynakla girin.</p>
            <p className="mt-2 text-sm text-ink-3">Keşfet sayfasında yazıları kategoriye, süreye ve popülerliğe göre süzün.</p>
            <Link href="/kesfet" className="btn btn-ghost btn-sm mt-5">
              Keşfet
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
