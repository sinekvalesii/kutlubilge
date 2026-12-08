import Link from "next/link";
import type { Metadata } from "next";
import { deleteCategory } from "@/app/actions/admin";
import { ActionButton } from "@/components/admin/action-form";
import { CategoryForm } from "@/components/admin/category-form";
import { requireRole } from "@/lib/auth";
import { isAdmin } from "@/lib/roles";
import type { Category } from "@/lib/types";

export const metadata: Metadata = { title: "Kategoriler" };

export default async function CategoriesAdmin() {
  const { supabase, profile } = await requireRole(["admin", "editor"], "/yonetim/kategoriler");
  const [{ data }, { data: counts }] = await Promise.all([
    supabase
      .from("categories")
      .select("id, slug, name, numeral, description, long_description, subtopics, cover_image, sort_order, show_in_nav")
      .order("sort_order"),
    supabase.from("articles").select("category_id"),
  ]);
  const categories = (data ?? []) as Category[];
  const countBy = new Map<string, number>();
  for (const r of (counts ?? []) as Array<{ category_id: string }>) countBy.set(r.category_id, (countBy.get(r.category_id) ?? 0) + 1);

  return (
    <div className="space-y-10">
      <header>
        <p className="kicker">Düzen</p>
        <h1 className="display-l mt-2">Kategoriler</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-3">
          Bölümlerin adı, adresi, tanıtım metni ve alt başlıkları. Üst menüde gösterilenler sitenin ana gezinmesinde yer alır.
          Kategorileri yalnızca yöneticiler silebilir; içinde yazı bulunan kategori silinemez.
        </p>
      </header>

      <details className="border border-ink p-5">
        <summary className="cursor-pointer font-serif text-xl">+ Yeni kategori</summary>
        <div className="mt-5">
          <CategoryForm />
        </div>
      </details>

      <ul className="divide-y divide-rule border-y border-ink">
        {categories.map((c) => (
          <li key={c.id}>
            <details className="group py-4">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-4 gap-y-1">
                <span className="numeral w-10 text-xl">{c.numeral}</span>
                <span className="font-serif text-xl">{c.name}</span>
                <span className="text-xs text-ink-3">/{c.slug}</span>
                {c.show_in_nav && <span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-bronze">Menüde</span>}
                <span className="ml-auto text-xs text-ink-3">
                  {countBy.get(c.id) ?? 0} yazı · sıra {c.sort_order}
                </span>
                <span className="text-xs font-semibold text-ink-2 group-open:hidden">Düzenle</span>
              </summary>
              <div className="mt-5 border-l-2 border-bronze pl-5">
                <CategoryForm category={c} />
                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-rule pt-4 text-sm">
                  <Link href={`/${c.slug}`} target="_blank" className="link-inline">
                    Bölüm sayfasını aç
                  </Link>
                  {isAdmin(profile.role) && (
                    <ActionButton
                      action={deleteCategory}
                      fields={{ id: c.id }}
                      confirm={`“${c.name}” kategorisi silinsin mi?`}
                      className="btn btn-quiet btn-sm text-danger"
                    >
                      Kategoriyi sil
                    </ActionButton>
                  )}
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}
