import Link from "next/link";
import type { Metadata } from "next";
import { ArticleGrid } from "@/components/article-cards";
import { ExploreFilters } from "@/components/explore-filters";
import { IconShuffle } from "@/components/icons";
import { Avatar, EmptyState, Pagination } from "@/components/ui";
import { EXPLORE_PAGE_SIZE, exploreArticles, type ExploreFilters as Filters } from "@/lib/data/articles";
import { getCategories, getPopularTags } from "@/lib/data/categories";
import { searchSite } from "@/lib/data/search";
import { ROLE_LABELS } from "@/lib/roles";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }): Promise<Metadata> {
  const sp = await searchParams;
  const q = sp.q?.trim();
  return buildMetadata({
    title: q ? `“${q}” için sonuçlar` : "Keşfet",
    description: "Kutlu Bilge arşivinde kategoriye, tarihe, okuma süresine ve popülerliğe göre keşif yapın.",
    path: "/kesfet",
    noindex: Boolean(q || sp.kategori || sp.sayfa),
  });
}

function pickString<T extends string>(v: string | undefined, allowed: readonly T[]): T | undefined {
  return allowed.includes(v as T) ? (v as T) : undefined;
}

export default async function ExplorePage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const filters: Filters = {
    q: (sp.q ?? "").slice(0, 120),
    kategori: sp.kategori?.slice(0, 60) || undefined,
    tarih: pickString(sp.tarih, ["7g", "30g", "1y"] as const) ?? "",
    sure: pickString(sp.sure, ["kisa", "orta", "uzun"] as const) ?? "",
    sirala: pickString(sp.sirala, ["yeni", "okunan", "begenilen"] as const) ?? "yeni",
    secki: sp.secki === "1",
    sayfa: Math.max(1, Number.parseInt(sp.sayfa ?? "1", 10) || 1),
  };

  const [categories, result, tags, side] = await Promise.all([
    getCategories(),
    exploreArticles(filters),
    getPopularTags(20),
    filters.q && filters.q.trim().length >= 2 ? searchSite(filters.q, 6) : Promise.resolve(null),
  ]);
  const totalPages = Math.max(1, Math.ceil(result.total / EXPLORE_PAGE_SIZE));
  const hrefFor = (page: number) => {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(sp)) if (v && k !== "sayfa") params.set(k, v);
    if (page > 1) params.set("sayfa", String(page));
    const qs = params.toString();
    return qs ? `/kesfet?${qs}` : "/kesfet";
  };
  const activeFilters = Boolean(filters.q || filters.kategori || filters.tarih || filters.sure || filters.secki || filters.sirala !== "yeni");

  return (
    <div className="container-kb pt-10 sm:pt-14">
      <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="kicker">Arşiv</p>
          <h1 className="display-xl mt-3">Keşfet</h1>
          <p className="dek mt-4 max-w-xl text-xl">
            Bütün yazılar tek bir yerde. Bir soru, bir isim ya da bir merakla başlayın.
          </p>
        </div>
        <div className="flex lg:col-span-5 lg:justify-end">
          <Link href="/rastgele" prefetch={false} className="btn btn-ghost">
            <IconShuffle size={16} /> Rastgele bir yazı
          </Link>
        </div>
      </header>

      <ExploreFilters
        categories={categories.map((c) => ({ slug: c.slug, name: c.name }))}
        values={{
          q: filters.q ?? "",
          kategori: filters.kategori ?? "",
          tarih: filters.tarih ?? "",
          sure: filters.sure ?? "",
          sirala: filters.sirala ?? "yeni",
          secki: Boolean(filters.secki),
        }}
      />

      {side && (side.people.length > 0 || side.categories.length > 0) && (
        <section className="mt-10 grid gap-8 border-b border-rule pb-10 md:grid-cols-2" aria-label="Diğer eşleşmeler">
          {side.categories.length > 0 && (
            <div>
              <p className="kicker mb-3">Bölümler</p>
              <div className="flex flex-wrap gap-2">
                {side.categories.map((c) => (
                  <Link key={c.slug} href={`/${c.slug}`} className="chip">
                    <span className="numeral">{c.numeral}</span> {c.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
          {side.people.length > 0 && (
            <div>
              <p className="kicker mb-3">Yazarlar ve üyeler</p>
              <ul className="space-y-3">
                {side.people.map((p) => (
                  <li key={p.id}>
                    <Link href={`/uye/${p.username}`} className="group flex items-center gap-3">
                      <Avatar src={p.avatar_url} name={p.full_name} size={36} />
                      <span>
                        <span className="block text-sm font-semibold group-hover:underline">{p.full_name}</span>
                        <span className="block text-xs text-ink-3">
                          @{p.username} · {ROLE_LABELS[p.role]}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      <section className="mt-10" aria-live="polite">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="text-sm text-ink-3">
            <span className="font-semibold text-ink">{result.total}</span> yazı bulundu
            {filters.q ? (
              <>
                {" "}
                · “<span className="text-ink">{filters.q}</span>”
              </>
            ) : null}
          </p>
          {activeFilters && (
            <Link href="/kesfet" className="text-sm font-semibold text-bronze hover:text-ink">
              Filtreleri temizle
            </Link>
          )}
        </div>
        <div className="mt-8">
          {result.items.length > 0 ? (
            <ArticleGrid items={result.items} />
          ) : (
            <EmptyState
              title="Aradığınız ölçütlere uyan yazı bulunamadı"
              action={
                <Link href="/kesfet" className="btn btn-ghost">
                  Bütün yazıları göster
                </Link>
              }
            >
              Daha genel bir sözcük deneyin ya da filtrelerden birkaçını kaldırın.
            </EmptyState>
          )}
        </div>
        <Pagination page={result.page} totalPages={totalPages} hrefFor={hrefFor} />
      </section>

      {tags.length > 0 && (
        <section className="mt-20" aria-labelledby="etiket-bulutu">
          <div className="rule-ink pt-4">
            <h2 id="etiket-bulutu" className="font-serif text-[1.6rem]">
              Sık geçen konular
            </h2>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {tags.map((t) => (
              <Link key={t.slug} href={`/etiket/${t.slug}`} className="chip">
                #{t.name}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
