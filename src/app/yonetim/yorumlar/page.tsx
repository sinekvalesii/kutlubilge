import Link from "next/link";
import type { Metadata } from "next";
import { ModerationItem, StatusFilter } from "@/components/admin/moderation";
import { EmptyState, Pagination } from "@/components/ui";
import { requireRole } from "@/lib/auth";
import type { ContentStatus } from "@/lib/types";

export const metadata: Metadata = { title: "Yorumlar" };

const PAGE = 30;

interface Row {
  id: string;
  body: string;
  status: ContentStatus;
  created_at: string;
  parent_id: string | null;
  author: { username: string; full_name: string; avatar_url: string | null } | null;
  article: { title: string; slug: string; category: { slug: string } | null } | null;
}

export default async function CommentsAdmin({ searchParams }: { searchParams: Promise<{ durum?: string; sayfa?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireRole(["admin", "editor"], "/yonetim/yorumlar");
  const durum = sp.durum === "gizli" || sp.durum === "gorunur" ? sp.durum : "tumu";
  const page = Math.max(1, Number.parseInt(sp.sayfa ?? "1", 10) || 1);

  let query = supabase
    .from("comments")
    .select(
      "id, body, status, created_at, parent_id, author:profiles!comments_author_id_fkey(username, full_name, avatar_url), article:articles!comments_article_id_fkey(title, slug, category:categories!articles_category_id_fkey(slug))",
      { count: "exact" },
    );
  if (durum === "gizli") query = query.eq("status", "hidden");
  if (durum === "gorunur") query = query.eq("status", "visible");
  const { data, count } = await query.order("created_at", { ascending: false }).range((page - 1) * PAGE, page * PAGE - 1);
  const rows = (data ?? []) as unknown as Row[];

  return (
    <div className="space-y-6">
      <header>
        <p className="kicker">Topluluk</p>
        <h1 className="display-l mt-2">Yazı yorumları</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-3">
          Gizlenen yorumlar okurlara görünmez ama yazarı ve editörler görmeye devam eder; sayaçlar otomatik güncellenir. Silme işlemi kalıcıdır.
        </p>
      </header>
      <StatusFilter base="/yonetim/yorumlar" current={durum} />
      {rows.length === 0 ? (
        <EmptyState title="Yorum yok" />
      ) : (
        <ul className="border-t border-ink">
          {rows.map((c) => (
            <ModerationItem
              key={c.id}
              table="comments"
              id={c.id}
              status={c.status}
              body={c.body}
              createdAt={c.created_at}
              author={c.author}
              context={
                c.article ? (
                  <>
                    {c.parent_id ? "Yanıt · " : ""}
                    <Link href={`/${c.article.category?.slug}/${c.article.slug}#yorumlar`} target="_blank" className="link-inline">
                      {c.article.title}
                    </Link>
                  </>
                ) : (
                  "Yazı silinmiş"
                )
              }
            />
          ))}
        </ul>
      )}
      <Pagination
        page={page}
        totalPages={Math.ceil((count ?? 0) / PAGE)}
        hrefFor={(p) => `/yonetim/yorumlar?${new URLSearchParams({ ...(durum !== "tumu" ? { durum } : {}), ...(p > 1 ? { sayfa: String(p) } : {}) })}`}
      />
    </div>
  );
}
