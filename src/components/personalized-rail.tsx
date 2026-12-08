"use client";

import { useEffect, useState } from "react";
import { StoryRow } from "./article-cards";
import { useAuth } from "./providers";
import { SectionHeading } from "./ui";
import { getBrowserClient } from "@/lib/supabase/client";
import type { ArticleListItem } from "@/lib/types";

const SELECT: string =
  "id, slug, title, excerpt, cover_image, cover_alt, published_at, reading_minutes, view_count, like_count, comment_count, is_editors_pick, is_headline, is_sample, category:categories!articles_category_id_fkey(slug, name, numeral), author:profiles!articles_author_id_fkey(id, username, full_name, avatar_url)";

/** Okuma geçmişi, beğeniler ve ilgi alanlarına göre öneriler — yalnızca oturum açmış üyeler için. */
export function PersonalizedRail({ title = "Sizin İçin", limit = 4 }: { title?: string; limit?: number }) {
  const { state } = useAuth();
  const [items, setItems] = useState<ArticleListItem[] | null>(null);
  const userId = state.status === "auth" ? state.userId : null;

  useEffect(() => {
    if (!userId) return;
    const supabase = getBrowserClient();
    if (!supabase) return;
    let active = true;
    supabase
      .rpc("recommended_articles", { p_limit: limit })
      .select(SELECT)
      .then(({ data }) => {
        if (active) setItems(((data ?? []) as unknown as ArticleListItem[]).filter((a) => a.category));
      });
    return () => {
      active = false;
    };
  }, [userId, limit]);

  if (!userId || !items || items.length === 0) return null;

  return (
    <section className="container-kb mt-24" aria-label="Size özel öneriler">
      <SectionHeading
        numeral="✦"
        title={title}
        lede="Okuduklarınıza, beğendiklerinize ve ilgi alanlarınıza göre seçtik."
        href="/panel"
        linkLabel="Kontrol paneli"
      />
      <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
        {items.map((a) => (
          <StoryRow key={a.id} a={a} className="border-t border-rule pt-6" />
        ))}
      </div>
    </section>
  );
}
