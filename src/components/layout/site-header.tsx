import { getCategories } from "@/lib/data/categories";
import { formatDateFull } from "@/lib/format";
import { getDailyThought } from "@/content/thoughts";
import { HeaderChrome } from "./header-chrome";

export async function SiteHeader() {
  const categories = await getCategories();
  const thought = getDailyThought();
  return (
    <HeaderChrome
      categories={categories.map((c) => ({
        slug: c.slug,
        name: c.name,
        numeral: c.numeral,
        description: c.description,
        show_in_nav: c.show_in_nav,
      }))}
      dateLabel={formatDateFull(new Date())}
      thought={{ text: thought.text, author: thought.author }}
    />
  );
}
