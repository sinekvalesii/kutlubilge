import Link from "next/link";
import type { Metadata } from "next";
import { deleteTag } from "@/app/actions/admin";
import { ActionButton } from "@/components/admin/action-form";
import { TagForm } from "@/components/admin/category-form";
import { IconTrash } from "@/components/icons";
import { EmptyState } from "@/components/ui";
import { requireRole } from "@/lib/auth";

export const metadata: Metadata = { title: "Etiketler" };

interface Row {
  id: string;
  name: string;
  slug: string;
  article_tags: Array<{ count: number }>;
}

export default async function TagsAdmin({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireRole(["admin", "editor"], "/yonetim/etiketler");
  const q = (sp.q ?? "").replace(/[%_*\\(),]/g, " ").trim().slice(0, 60);
  let query = supabase.from("tags").select("id, name, slug, article_tags(count)").order("name").limit(500);
  if (q) query = query.ilike("name", `%${q}%`);
  const { data } = await query;
  const tags = (data ?? []) as unknown as Row[];

  return (
    <div className="space-y-8">
      <header>
        <p className="kicker">Düzen</p>
        <h1 className="display-l mt-2">Etiketler</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-3">
          Etiketler yazı düzenleyicisinde yazılarak da oluşturulur. Buradan yeniden adlandırabilir, kullanılmayanları silebilirsiniz.
        </p>
      </header>

      <div className="flex flex-wrap items-start justify-between gap-6 border-y border-rule py-4">
        <div>
          <p className="field-label">Yeni etiket</p>
          <TagForm />
        </div>
        <form role="search" className="flex items-end gap-2">
          <label>
            <span className="field-label">Ara</span>
            <input name="q" defaultValue={q} className="field-box w-56 py-1.5 text-sm" placeholder="Etiket adı" />
          </label>
          <button className="btn btn-ghost btn-sm" type="submit">
            Ara
          </button>
        </form>
      </div>

      {tags.length === 0 ? (
        <EmptyState title="Etiket bulunamadı" />
      ) : (
        <ul className="divide-y divide-rule">
          {tags.map((t) => {
            const count = t.article_tags?.[0]?.count ?? 0;
            return (
              <li key={t.id} className="flex flex-wrap items-center gap-4 py-3">
                <TagForm tag={t} />
                <span className="text-xs text-ink-3">
                  #{t.slug} · {count} yazı
                </span>
                <span className="ml-auto flex items-center gap-1">
                  <Link href={`/etiket/${t.slug}`} target="_blank" className="btn btn-quiet btn-sm">
                    Gör
                  </Link>
                  <ActionButton
                    action={deleteTag}
                    fields={{ id: t.id }}
                    confirm={`“${t.name}” etiketi silinsin mi?${count ? ` ${count} yazıdan kaldırılacak.` : ""}`}
                    className="btn btn-quiet btn-sm text-danger"
                  >
                    <IconTrash size={15} />
                    <span className="sr-only">Sil: {t.name}</span>
                  </ActionButton>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
