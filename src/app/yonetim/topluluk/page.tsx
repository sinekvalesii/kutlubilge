import Link from "next/link";
import type { Metadata } from "next";
import { ModerationItem, StatusFilter } from "@/components/admin/moderation";
import { EmptyState, Pagination } from "@/components/ui";
import { requireRole } from "@/lib/auth";
import { POST_KIND_LABELS } from "@/lib/roles";
import type { ContentStatus, PostKind } from "@/lib/types";
import { cn, truncate } from "@/lib/utils";

export const metadata: Metadata = { title: "Topluluk paylaşımları" };

const PAGE = 30;

interface PostRow {
  id: string;
  kind: PostKind;
  body: string;
  status: ContentStatus;
  created_at: string;
  like_count: number;
  comment_count: number;
  image_url: string | null;
  link_url: string | null;
  author: { username: string; full_name: string; avatar_url: string | null } | null;
}

interface ReplyRow {
  id: string;
  body: string;
  status: ContentStatus;
  created_at: string;
  post_id: string;
  author: { username: string; full_name: string; avatar_url: string | null } | null;
  post: { body: string } | null;
}

export default async function CommunityAdmin({
  searchParams,
}: {
  searchParams: Promise<{ durum?: string; sayfa?: string; tur?: string }>;
}) {
  const sp = await searchParams;
  const { supabase } = await requireRole(["admin", "editor"], "/yonetim/topluluk");
  const durum = sp.durum === "gizli" || sp.durum === "gorunur" ? sp.durum : "tumu";
  const tur = sp.tur === "yanitlar" ? "yanitlar" : "paylasimlar";
  const page = Math.max(1, Number.parseInt(sp.sayfa ?? "1", 10) || 1);
  const range: [number, number] = [(page - 1) * PAGE, page * PAGE - 1];

  let total = 0;
  let posts: PostRow[] = [];
  let replies: ReplyRow[] = [];
  if (tur === "paylasimlar") {
    let q = supabase
      .from("posts")
      .select("id, kind, body, status, created_at, like_count, comment_count, image_url, link_url, author:profiles!posts_author_id_fkey(username, full_name, avatar_url)", {
        count: "exact",
      });
    if (durum === "gizli") q = q.eq("status", "hidden");
    if (durum === "gorunur") q = q.eq("status", "visible");
    const { data, count } = await q.order("created_at", { ascending: false }).range(...range);
    posts = (data ?? []) as unknown as PostRow[];
    total = count ?? 0;
  } else {
    let q = supabase
      .from("post_comments")
      .select("id, body, status, created_at, post_id, author:profiles!post_comments_author_id_fkey(username, full_name, avatar_url), post:posts!post_comments_post_id_fkey(body)", {
        count: "exact",
      });
    if (durum === "gizli") q = q.eq("status", "hidden");
    if (durum === "gorunur") q = q.eq("status", "visible");
    const { data, count } = await q.order("created_at", { ascending: false }).range(...range);
    replies = (data ?? []) as unknown as ReplyRow[];
    total = count ?? 0;
  }

  const extra: Record<string, string> = tur === "yanitlar" ? { tur } : {};

  return (
    <div className="space-y-6">
      <header>
        <p className="kicker">Topluluk</p>
        <h1 className="display-l mt-2">Paylaşımlar ve yanıtlar</h1>
      </header>
      <nav aria-label="Tür" className="flex gap-1 border-b border-rule">
        {[
          { id: "paylasimlar", label: "Paylaşımlar" },
          { id: "yanitlar", label: "Yanıtlar" },
        ].map((t) => (
          <Link
            key={t.id}
            href={t.id === "yanitlar" ? "/yonetim/topluluk?tur=yanitlar" : "/yonetim/topluluk"}
            aria-current={tur === t.id ? "page" : undefined}
            className={cn("relative px-4 py-2.5 text-sm font-semibold", tur === t.id ? "text-ink" : "text-ink-3 hover:text-ink")}
          >
            {t.label}
            {tur === t.id && <span className="absolute inset-x-3 -bottom-px h-0.5 bg-bronze" aria-hidden />}
          </Link>
        ))}
      </nav>
      <StatusFilter base="/yonetim/topluluk" current={durum} extra={extra} />

      {tur === "paylasimlar" ? (
        posts.length === 0 ? (
          <EmptyState title="Paylaşım yok" />
        ) : (
          <ul className="border-t border-ink">
            {posts.map((p) => (
              <ModerationItem
                key={p.id}
                table="posts"
                id={p.id}
                status={p.status}
                body={p.body}
                createdAt={p.created_at}
                author={p.author}
                context={
                  <>
                    {POST_KIND_LABELS[p.kind]} · {p.like_count} beğeni · {p.comment_count} yanıt
                    {p.image_url && " · görselli"}
                    {p.link_url && " · bağlantılı"} ·{" "}
                    <Link href={`/topluluk/${p.id}`} target="_blank" className="link-inline">
                      Paylaşımı aç
                    </Link>
                  </>
                }
              />
            ))}
          </ul>
        )
      ) : replies.length === 0 ? (
        <EmptyState title="Yanıt yok" />
      ) : (
        <ul className="border-t border-ink">
          {replies.map((r) => (
            <ModerationItem
              key={r.id}
              table="post_comments"
              id={r.id}
              status={r.status}
              body={r.body}
              createdAt={r.created_at}
              author={r.author}
              context={
                <>
                  Yanıtlanan:{" "}
                  <Link href={`/topluluk/${r.post_id}`} target="_blank" className="link-inline">
                    “{truncate(r.post?.body ?? "", 70)}”
                  </Link>
                </>
              }
            />
          ))}
        </ul>
      )}
      <Pagination
        page={page}
        totalPages={Math.ceil(total / PAGE)}
        hrefFor={(p) =>
          `/yonetim/topluluk?${new URLSearchParams({ ...extra, ...(durum !== "tumu" ? { durum } : {}), ...(p > 1 ? { sayfa: String(p) } : {}) })}`
        }
      />
    </div>
  );
}
