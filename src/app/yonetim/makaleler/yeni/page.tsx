import Link from "next/link";
import type { Metadata } from "next";
import { ArticleEditor } from "@/components/admin/article-editor";
import { IconArrowLeft } from "@/components/icons";
import { requireRole } from "@/lib/auth";
import { getCategories } from "@/lib/data/categories";
import { coverLibrary, editorLookups } from "@/lib/data/editor";
import { SITE_URL } from "@/lib/env";
import { isEditor } from "@/lib/roles";

export const metadata: Metadata = { title: "Yeni yazı" };

export default async function NewArticlePage() {
  const { supabase, user, profile } = await requireRole(["admin", "editor", "yazar"], "/yonetim/makaleler/yeni");
  const editor = isEditor(profile.role);
  const [categories, lookups] = await Promise.all([getCategories(), editorLookups(supabase, editor)]);

  return (
    <div>
      <Link href="/yonetim/makaleler" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-3 hover:text-ink">
        <IconArrowLeft size={15} /> Yazılar
      </Link>
      <p className="kicker mt-6">Yeni yazı</p>
      <div className="mt-6">
        <ArticleEditor
          article={{
            title: "",
            slug: "",
            excerpt: "",
            content: "",
            category_id: categories[0]?.id ?? "",
            author_id: user.id,
            cover_image: null,
            cover_alt: null,
            cover_caption: null,
            seo_title: null,
            seo_description: null,
            canonical_url: null,
            published_at: null,
            status: "draft",
            is_editors_pick: false,
            is_sample: false,
            tags: [],
            footnotes: [],
            bibliography: [],
          }}
          categories={categories.map((c) => ({ id: c.id, name: c.name, slug: c.slug }))}
          authors={lookups.authors}
          tagSuggestions={lookups.tagSuggestions}
          coverLibrary={coverLibrary()}
          role={profile.role}
          userId={user.id}
          siteUrl={SITE_URL}
        />
      </div>
    </div>
  );
}
