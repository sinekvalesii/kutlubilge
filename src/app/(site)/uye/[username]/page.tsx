import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArticleGrid } from "@/components/article-cards";
import { Emblem } from "@/components/brand";
import { PostCard } from "@/components/community/post-card";
import { FollowButton } from "@/components/follow-button";
import { IconExternal } from "@/components/icons";
import { ProfileStats } from "@/components/profile/profile-stats";
import { Avatar, EmptyState, Notice } from "@/components/ui";
import { getSession } from "@/lib/auth";
import { getArticles } from "@/lib/data/articles";
import { getCategories } from "@/lib/data/categories";
import { getPostsByAuthor, getViewerPostLikes } from "@/lib/data/posts";
import {
  getBookmarkedArticles,
  getFollowers,
  getFollowing,
  getLikedArticles,
  getProfileByUsername,
  getProfileStats,
} from "@/lib/data/profiles";
import { isSupabaseConfigured } from "@/lib/env";
import { formatMonthYear } from "@/lib/format";
import { ROLE_LABELS, isStaff } from "@/lib/roles";
import { buildMetadata } from "@/lib/seo";
import { createPublicClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/types";
import { cn, truncate } from "@/lib/utils";

type Params = { username: string };
type Tab = "yazilar" | "paylasimlar" | "begeniler" | "takipciler" | "takip" | "kaydedilenler";

async function load(username: string) {
  const session = await getSession();
  const supabase = session?.supabase ?? (isSupabaseConfigured ? createPublicClient() : null);
  const profile = await getProfileByUsername(supabase, decodeURIComponent(username));
  return { session, supabase, profile };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { username } = await params;
  const { profile } = await load(username);
  if (!profile) return { title: "Üye bulunamadı", robots: { index: false } };
  return buildMetadata({
    title: `${profile.full_name} (@${profile.username})`,
    description: profile.bio ? truncate(profile.bio, 160) : `${profile.full_name}, Kutlu Bilge'de yazıyor ve tartışıyor.`,
    path: `/uye/${profile.username}`,
    type: "profile",
    // Yalnızca yazar ve editör profilleri arama motorlarına açılır; üyelerin gizliliği korunur.
    noindex: !isStaff(profile.role) || profile.is_banned,
  });
}

export default async function ProfilePage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<{ sekme?: string }>;
}) {
  const { username } = await params;
  const sp = await searchParams;
  const { session, supabase, profile } = await load(username);
  if (!profile) notFound();

  const isSelf = session?.user.id === profile.id;
  const [stats, categories] = await Promise.all([getProfileStats(supabase, profile.id), getCategories()]);
  const showArticles = stats.articles > 0 || isStaff(profile.role);

  const tabs: Array<{ id: Tab; label: string }> = [
    ...(showArticles ? [{ id: "yazilar" as const, label: "Yazılar" }] : []),
    { id: "paylasimlar", label: "Paylaşımlar" },
    { id: "begeniler", label: "Beğendikleri" },
    { id: "takipciler", label: "Takipçiler" },
    { id: "takip", label: "Takip ettikleri" },
    ...(isSelf ? [{ id: "kaydedilenler" as const, label: "Kaydedilenler" }] : []),
  ];
  const tab: Tab = tabs.some((t) => t.id === sp.sekme) ? (sp.sekme as Tab) : tabs[0].id;
  const interests = categories.filter((c) => profile.interests.includes(c.slug));

  return (
    <div className="pb-6">
      {/* Kapak */}
      <div className="relative h-44 overflow-hidden border-b border-ink sm:h-64">
        {profile.cover_url ? (
          <Image src={profile.cover_url} alt="" fill priority sizes="100vw" className="object-cover" />
        ) : (
          <div className="band-night starfield absolute inset-0">
            <Emblem className="absolute -right-10 -top-16 h-80 w-80 text-white/[0.06] sm:right-16" />
          </div>
        )}
      </div>

      <div className="container-kb">
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
          <span className="-mt-14 inline-block self-start rounded-full bg-paper p-1.5 sm:-mt-16">
            <Avatar src={profile.avatar_url} name={profile.full_name} size={124} />
          </span>
          <div className="min-w-0 flex-1 sm:pt-5">
            <p className="kicker">
              {profile.is_system ? "Yayın kurulu" : profile.role === "uye" ? "Üye" : ROLE_LABELS[profile.role]}
            </p>
            <h1 className="mt-2 font-serif text-[2.2rem] leading-[1.05] tracking-[-0.015em] sm:text-[2.8rem]">{profile.full_name}</h1>
            <p className="mt-1.5 text-sm text-ink-3">
              @{profile.username} · {formatMonthYear(profile.created_at)} tarihinden beri üye
            </p>
          </div>
        </div>

        {profile.is_banned && (
          <Notice tone="danger" className="mt-6">
            Bu hesap topluluk kurallarını ihlal ettiği için askıya alındı.
          </Notice>
        )}

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {profile.bio && <p className="dek max-w-2xl text-[1.2rem] leading-snug">{profile.bio}</p>}
            {profile.website && (
              <a
                href={profile.website}
                target="_blank"
                rel="nofollow ugc noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-bronze"
              >
                <IconExternal size={14} /> {profile.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
              </a>
            )}
            <div className="mt-6">
              <ProfileStats profileId={profile.id} username={profile.username} stats={stats} />
            </div>
          </div>
          {interests.length > 0 && (
            <div className="lg:col-span-4">
              <p className="kicker">İlgi alanları</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {interests.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/${c.slug}`} className="chip">
                      <span className="numeral text-xs">{c.numeral}</span> {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <nav aria-label="Profil bölümleri" className="scrollbar-none mt-12 flex gap-1 overflow-x-auto border-b border-rule">
          {tabs.map((t) => (
            <Link
              key={t.id}
              href={`/uye/${profile.username}?sekme=${t.id}`}
              scroll={false}
              aria-current={tab === t.id ? "page" : undefined}
              className={cn(
                "relative shrink-0 px-4 py-3 text-sm font-semibold transition-colors",
                tab === t.id ? "text-ink" : "text-ink-3 hover:text-ink",
              )}
            >
              {t.label}
              {tab === t.id && <span className="absolute inset-x-3 -bottom-px h-0.5 bg-bronze" aria-hidden />}
            </Link>
          ))}
        </nav>

        <div className="mt-10">
          <TabContent tab={tab} profile={profile} isSelf={isSelf} viewerId={session?.user.id ?? null} supabase={supabase} />
        </div>
      </div>
    </div>
  );
}

async function TabContent({
  tab,
  profile,
  isSelf,
  viewerId,
  supabase,
}: {
  tab: Tab;
  profile: Profile;
  isSelf: boolean;
  viewerId: string | null;
  supabase: Awaited<ReturnType<typeof load>>["supabase"];
}) {
  const name = isSelf ? "Siz" : profile.full_name;

  if (tab === "yazilar") {
    const items = await getArticles({ authorId: profile.id, limit: 30 });
    if (items.length === 0) return <EmptyState title="Henüz yayımlanmış yazı yok" />;
    return <ArticleGrid items={items} />;
  }

  if (tab === "paylasimlar") {
    const posts = await getPostsByAuthor(supabase, profile.id, 30);
    if (posts.length === 0) {
      return (
        <EmptyState
          title={isSelf ? "Henüz bir şey paylaşmadınız" : "Henüz paylaşım yok"}
          action={
            isSelf ? (
              <Link href="/topluluk" className="btn btn-primary btn-sm">
                Topluluğa yaz
              </Link>
            ) : undefined
          }
        />
      );
    }
    const liked = await getViewerPostLikes(supabase, viewerId, posts.map((p) => p.id));
    return (
      <div className="max-w-3xl">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} initiallyLiked={liked.has(p.id)} />
        ))}
      </div>
    );
  }

  if (!isSupabaseConfigured || !supabase) {
    return <EmptyState title="Bu bölüm veritabanı bağlandığında görünecek" />;
  }

  if (tab === "begeniler") {
    const items = await getLikedArticles(supabase, profile.id);
    if (items.length === 0) return <EmptyState title={`${name} henüz bir yazı beğenmedi`} />;
    return <ArticleGrid items={items} />;
  }

  if (tab === "kaydedilenler") {
    // Kaydedilenler kişiye özeldir: hem burada hem de RLS politikasında yalnızca sahibine açılır.
    if (!isSelf) return null;
    const items = await getBookmarkedArticles(supabase, profile.id);
    if (items.length === 0) {
      return (
        <EmptyState title="Okuma listeniz boş">Yazılardaki “Kaydet” düğmesiyle okuma listenizi oluşturabilirsiniz.</EmptyState>
      );
    }
    return <ArticleGrid items={items} />;
  }

  const people = tab === "takipciler" ? await getFollowers(supabase, profile.id) : await getFollowing(supabase, profile.id);
  if (people.length === 0) {
    return (
      <EmptyState
        title={tab === "takipciler" ? "Henüz takipçi yok" : isSelf ? "Henüz kimseyi takip etmiyorsunuz" : "Henüz kimseyi takip etmiyor"}
      />
    );
  }
  return (
    <ul className="grid gap-x-10 gap-y-2 sm:grid-cols-2">
      {people.map((p) => (
        <li key={p.id} className="flex items-center gap-4 border-b border-rule py-4">
          <Link href={`/uye/${p.username}`} className="flex min-w-0 flex-1 items-center gap-3">
            <Avatar src={p.avatar_url} name={p.full_name} size={44} />
            <span className="min-w-0">
              <span className="block truncate font-semibold hover:underline">{p.full_name}</span>
              <span className="block truncate text-xs text-ink-3">
                @{p.username}
                {p.role !== "uye" && ` · ${ROLE_LABELS[p.role]}`}
              </span>
              {p.bio && <span className="mt-0.5 line-clamp-1 block text-xs text-ink-3">{p.bio}</span>}
            </span>
          </Link>
          <FollowButton profileId={p.id} username={p.username} />
        </li>
      ))}
    </ul>
  );
}
