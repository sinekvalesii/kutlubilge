import Link from "next/link";
import type { Metadata } from "next";
import { deleteArticle, setArticleStatus } from "@/app/actions/admin";
import { ActionButton, StatusBadge } from "@/components/admin/action-form";
import { IconEdit, IconEye, IconPlus, IconTrash } from "@/components/icons";
import { EmptyState, Pagination } from "@/components/ui";
import { requireRole } from "@/lib/auth";
import { getCategories } from "@/lib/data/categories";
import { formatCompact, formatDate, formatDateTime } from "@/lib/format";
import { STATUS_LABELS, isEditor } from "@/lib/roles";
import type { ArticleStatus } from "@/lib/types";

export const metadata: Metadata = { title: "Yazılar" };

const PAGE = 25;
const STATUSES: ArticleStatus[] = ["draft", "review", "scheduled", "published", "archived"];

interface Row {
  id: string;
  title: string;
  slug: string;
  status: ArticleStatus;
  published_at: string | null;
  updated_at: string;
  view_count: number;
  like_count: number;
  comment_count: number;
  is_editors_pick: boolean;
  is_headline: boolean;
  is_sample: boolean;
  author_id: string | null;
  category: { slug: string; name: string } | null;
  author: { full_name: string; username: string } | null;
}

/** Zamanı gelmiş "zamanlanmış" yazılar fiilen yayındadır. */
function effectiveStatus(a: Pick<Row, "status" | "published_at">): ArticleStatus {
  if (a.status === "scheduled" && a.published_at && new Date(a.published_at) <= new Date()) return "published";
  if (a.status === "published" && a.published_at && new Date(a.published_at) > new Date()) return "scheduled";
  return a.status;
}

export default async function AdminArticles({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; durum?: string; kategori?: string; sayfa?: string }>;
}) {
  const sp = await searchParams;
  const { supabase, user, profile } = await requireRole(["admin", "editor", "yazar"], "/yonetim/makaleler");
  const editor = isEditor(profile.role);
  const categories = await getCategories();
  const page = Math.max(1, Number.parseInt(sp.sayfa ?? "1", 10) || 1);
  const status = STATUSES.includes(sp.durum as ArticleStatus) ? (sp.durum as ArticleStatus) : null;
  const category = categories.find((c) => c.slug === sp.kategori) ?? null;
  const q = (sp.q ?? "").replace(/[%_*\\(),]/g, " ").trim().slice(0, 80);

  let query = supabase
    .from("articles")
    .select(
      "id, title, slug, status, published_at, updated_at, view_count, like_count, comment_count, is_editors_pick, is_headline, is_sample, author_id, category:categories!articles_category_id_fkey(slug, name), author:profiles!articles_author_id_fkey(full_name, username)",
      { count: "exact" },
    );
  if (!editor) query = query.eq("author_id", user.id);
  if (status === "published") query = query.in("status", ["published", "scheduled"]).lte("published_at", new Date().toISOString());
  else if (status === "scheduled") query = query.in("status", ["published", "scheduled"]).gt("published_at", new Date().toISOString());
  else if (status) query = query.eq("status", status);
  if (category) query = query.eq("category_id", category.id);
  if (q) query = query.ilike("title", `%${q}%`);
  const { data, count, error } = await query.order("updated_at", { ascending: false }).range((page - 1) * PAGE, page * PAGE - 1);
  const rows = (data ?? []) as unknown as Row[];
  const total = count ?? 0;

  const hrefFor = (p: number) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (status) params.set("durum", status);
    if (category) params.set("kategori", category.slug);
    if (p > 1) params.set("sayfa", String(p));
    const s = params.toString();
    return `/yonetim/makaleler${s ? `?${s}` : ""}`;
  };

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="kicker">Yayın</p>
          <h1 className="display-l mt-2">{editor ? "Yazılar" : "Yazılarım"}</h1>
          <p className="mt-2 text-sm text-ink-3">{total} kayıt</p>
        </div>
        <Link href="/yonetim/makaleler/yeni" className="btn btn-primary btn-sm">
          <IconPlus size={16} /> Yeni yazı
        </Link>
      </header>

      <form className="mt-8 flex flex-wrap items-end gap-3 border-y border-rule py-4" role="search">
        <label className="min-w-[14rem] flex-1">
          <span className="field-label">Başlıkta ara</span>
          <input name="q" defaultValue={q} className="field-box py-2" placeholder="Örn. kuantum" />
        </label>
        <label>
          <span className="field-label">Durum</span>
          <select name="durum" defaultValue={status ?? ""} className="field-box py-2 pr-8">
            <option value="">Tümü</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="field-label">Kategori</span>
          <select name="kategori" defaultValue={category?.slug ?? ""} className="field-box py-2 pr-8">
            <option value="">Tümü</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn btn-ghost btn-sm">
          Süz
        </button>
        {(q || status || category) && (
          <Link href="/yonetim/makaleler" className="btn btn-quiet btn-sm">
            Temizle
          </Link>
        )}
      </form>

      {error && <p className="mt-6 text-sm text-danger">Liste yüklenemedi: {error.message}</p>}

      {rows.length === 0 ? (
        <EmptyState
          title="Kayıt bulunamadı"
          className="mt-8"
          action={
            <Link href="/yonetim/makaleler/yeni" className="btn btn-primary btn-sm">
              İlk yazıyı oluştur
            </Link>
          }
        />
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[56rem] text-sm">
            <thead>
              <tr className="border-b border-ink text-left text-[0.7rem] uppercase tracking-[0.12em] text-ink-3">
                <th className="py-2.5 pr-4 font-semibold">Yazı</th>
                <th className="py-2.5 pr-4 font-semibold">Yazar</th>
                <th className="py-2.5 pr-4 font-semibold">Durum</th>
                <th className="py-2.5 pr-4 font-semibold">Tarih</th>
                <th className="py-2.5 pr-4 text-right font-semibold">Okunma</th>
                <th className="py-2.5 text-right font-semibold">İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((a) => {
                const st = effectiveStatus(a);
                const live = st === "published";
                const canEdit = editor || (a.author_id === user.id && (a.status === "draft" || a.status === "review"));
                const canDelete = canEdit;
                return (
                  <tr key={a.id} className="border-b border-rule align-top">
                    <td className="max-w-[26rem] py-3 pr-4">
                      <Link href={`/yonetim/makaleler/${a.id}`} className="font-medium leading-snug hover:underline">
                        {a.title}
                      </Link>
                      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-3">
                        <span>{a.category?.name}</span>
                        <span aria-hidden>·</span>
                        <span className="truncate">/{a.slug}</span>
                        {a.is_headline && <span className="font-semibold text-bronze">Manşet</span>}
                        {a.is_editors_pick && <span className="font-semibold text-bronze">Editörün seçimi</span>}
                        {a.is_sample && <span className="border border-rule px-1">Örnek içerik</span>}
                      </p>
                    </td>
                    <td className="py-3 pr-4 text-ink-2">{a.author?.full_name ?? "—"}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={st} />
                    </td>
                    <td className="whitespace-nowrap py-3 pr-4 text-xs text-ink-3">
                      {st === "scheduled" ? (
                        <span title="Yayın zamanı">{formatDateTime(a.published_at)}</span>
                      ) : live ? (
                        <span title="Yayın tarihi">{formatDate(a.published_at)}</span>
                      ) : (
                        <span title="Son düzenleme">{formatDate(a.updated_at)}</span>
                      )}
                    </td>
                    <td className="py-3 pr-4 text-right tabular-nums text-ink-2">
                      {formatCompact(a.view_count)}
                      <span className="block text-xs text-ink-3">
                        {formatCompact(a.like_count)} beğeni · {formatCompact(a.comment_count)} yorum
                      </span>
                    </td>
                    <td className="py-2 text-right">
                      <div className="flex flex-wrap justify-end gap-1">
                        {canEdit && (
                          <Link href={`/yonetim/makaleler/${a.id}`} className="btn btn-quiet btn-sm" aria-label={`Düzenle: ${a.title}`}>
                            <IconEdit size={15} />
                          </Link>
                        )}
                        <Link
                          href={live && a.category ? `/${a.category.slug}/${a.slug}` : `/yonetim/makaleler/${a.id}/onizleme`}
                          className="btn btn-quiet btn-sm"
                          aria-label={live ? `Sitede gör: ${a.title}` : `Önizle: ${a.title}`}
                          target={live ? "_blank" : undefined}
                        >
                          <IconEye size={15} />
                        </Link>
                        {editor && (a.status === "review" || a.status === "draft") && (
                          <ActionButton
                            action={setArticleStatus}
                            fields={{ id: a.id, status: "published" }}
                            confirm={`“${a.title}” şimdi yayımlansın mı?`}
                            className="btn btn-quiet btn-sm text-success"
                          >
                            Yayımla
                          </ActionButton>
                        )}
                        {editor && live && (
                          <ActionButton
                            action={setArticleStatus}
                            fields={{ id: a.id, status: "draft" }}
                            confirm={`“${a.title}” yayından kaldırılıp taslağa alınsın mı?`}
                          >
                            Yayından kaldır
                          </ActionButton>
                        )}
                        {canDelete && (
                          <ActionButton
                            action={deleteArticle}
                            fields={{ id: a.id }}
                            confirm={`“${a.title}” kalıcı olarak silinsin mi? Yorumları ve beğenileri de silinir.`}
                            className="btn btn-quiet btn-sm text-danger"
                            title="Sil"
                          >
                            <IconTrash size={15} />
                            <span className="sr-only">Sil: {a.title}</span>
                          </ActionButton>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <Pagination page={page} totalPages={Math.ceil(total / PAGE)} hrefFor={hrefFor} />
    </div>
  );
}
