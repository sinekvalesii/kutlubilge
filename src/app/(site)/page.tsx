import Link from "next/link";
import type { Metadata } from "next";
import { Ornament, StarMark } from "@/components/brand";
import {
  StoryCard,
  StoryHero,
  StoryIndex,
  StoryNight,
  StoryRanked,
  StoryRow,
  StoryText,
} from "@/components/article-cards";
import { IconArrowRight, IconShuffle } from "@/components/icons";
import { NewsletterForm } from "@/components/newsletter-form";
import { PersonalizedRail } from "@/components/personalized-rail";
import { CoverImage, EmptyState, SectionHeading } from "@/components/ui";
import { HOME_SECTIONS } from "@/content/categories";
import { getDailyFact, getDailyThought } from "@/content/thoughts";
import { getHomeData } from "@/lib/data/articles";
import { jsonLdScript, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import type { ArticleListItem } from "@/lib/types";
import { articlePath } from "@/lib/utils";

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

function pick(list: ArticleListItem[], categories: readonly string[], exclude: Set<string>, n: number) {
  return list.filter((a) => categories.includes(a.category.slug) && !exclude.has(a.id)).slice(0, n);
}

export default async function HomePage() {
  const { headline, editorsPicks, recent, popular } = await getHomeData();
  const thought = getDailyThought();
  const fact = getDailyFact();

  if (!headline) {
    return (
      <div className="container-kb py-24">
        <EmptyState title="Yayın hazırlanıyor">
          Henüz yayımlanmış bir yazı yok. Yönetim panelinden ilk yazıyı yayımladığınızda ana sayfa burada canlanacak.
        </EmptyState>
      </div>
    );
  }

  const exclude = new Set([headline.id]);
  const [bilim, felsefe, tarih, evren, zihin] = HOME_SECTIONS.map((s) => ({
    ...s,
    items: pick(recent, s.categories, exclude, s.key === "tarih" ? 3 : 4),
  }));
  const latest = recent.filter((a) => a.id !== headline.id).slice(0, 6);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript([websiteJsonLd(), organizationJsonLd()])} />
      <h1 className="sr-only">Kutlu Bilge — Bilim, felsefe, tarih ve düşünce</h1>

      {/* ───── Manşet ───── */}
      <section className="container-kb pt-8 sm:pt-12" aria-label="Manşet">
        <StoryHero a={headline} />
      </section>

      {/* ───── I. Editörün Seçimi ───── */}
      {editorsPicks.length > 0 && (
        <section className="container-kb mt-20 sm:mt-28" aria-labelledby="editorun-secimi">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="rule-double pt-5 lg:sticky lg:top-24">
                <span className="numeral text-5xl leading-none">I</span>
                <h2 id="editorun-secimi" className="mt-3 font-serif text-[2.1rem] leading-tight">
                  Editörün Seçimi
                </h2>
                <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-ink-3">
                  Yayın kurulunun bu hafta özellikle okunmasını önerdiği yazılar: her biri kaynakçasıyla, sabırla okunmak için.
                </p>
                <Ornament className="mt-8 justify-start" />
              </div>
            </div>
            <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-8">
              {editorsPicks.map((a, i) => (
                <StoryText key={a.id} a={a} index={i + 1} className="border-t border-rule pt-5" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───── II. Bilimin Sınırları ───── */}
      {bilim.items.length > 0 && (
        <section className="container-kb mt-24" aria-label={bilim.title}>
          <SectionHeading numeral={bilim.numeral} title={bilim.title} lede={bilim.lede} href={bilim.href} />
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <StoryCard a={bilim.items[0]} size="lg" className="lg:col-span-7" />
            <div className="flex flex-col gap-8 lg:col-span-5">
              {bilim.items.slice(1).map((a) => (
                <StoryRow key={a.id} a={a} className="border-t border-rule pt-6 first:border-t-0 first:pt-0" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───── III. Felsefenin Derinlikleri (gece bandı) ───── */}
      {felsefe.items.length > 0 && (
        <section className="band-night relative mt-28 overflow-hidden py-20 sm:py-24" aria-label={felsefe.title}>
          <span
            aria-hidden
            className="pointer-events-none absolute -top-16 right-4 select-none font-serif text-[20rem] leading-none text-white/[0.04] sm:right-10"
          >
            “
          </span>
          <div className="container-kb relative">
            <SectionHeading numeral={felsefe.numeral} title={felsefe.title} lede={felsefe.lede} href={felsefe.href} />
            <div className="mt-12 grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <StoryNight a={felsefe.items[0]} large />
              </div>
              <div className="flex flex-col gap-10 border-t border-rule pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                {felsefe.items.slice(1, 4).map((a) => (
                  <StoryNight key={a.id} a={a} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ───── IV. Tarihin Hafızası ───── */}
      {tarih.items.length > 0 && (
        <section className="container-kb mt-24" aria-label={tarih.title}>
          <SectionHeading numeral={tarih.numeral} title={tarih.title} lede={tarih.lede} href={tarih.href} />
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {tarih.items.map((a) => (
              <StoryCard key={a.id} a={a} />
            ))}
          </div>
        </section>
      )}

      {/* ───── V. Evren ve Ötesi (yıldızlı gece bandı) ───── */}
      {evren.items.length > 0 && (
        <section className="band-night starfield mt-28 py-20 sm:py-24" aria-label={evren.title}>
          <div className="container-kb">
            <SectionHeading numeral={evren.numeral} title={evren.title} lede={evren.lede} href={evren.href} />
            <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <StoryNight a={evren.items[0]} large />
                <Link
                  href={articlePath(evren.items[0].category.slug, evren.items[0].slug)}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-bronze hover:text-ink"
                >
                  Yazıyı oku <IconArrowRight size={16} />
                </Link>
              </div>
              <Link
                href={articlePath(evren.items[0].category.slug, evren.items[0].slug)}
                className="group lg:col-span-7"
                tabIndex={-1}
                aria-hidden
              >
                <CoverImage src={evren.items[0].cover_image} alt="" ratio="16/10" className="ring-1 ring-white/10" />
              </Link>
            </div>
            {evren.items.length > 1 && (
              <div className="mt-14 grid gap-10 border-t border-rule pt-10 md:grid-cols-3">
                {evren.items.slice(1, 4).map((a) => (
                  <StoryNight key={a.id} a={a} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ───── VI. İnsan ve Zihin ───── */}
      {zihin.items.length > 0 && (
        <section className="container-kb mt-24" aria-label={zihin.title}>
          <SectionHeading numeral={zihin.numeral} title={zihin.title} lede={zihin.lede} href={zihin.href} />
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <StoryCard a={zihin.items[0]} className="lg:col-span-5" />
            <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
              {zihin.items.slice(1, 3).map((a) => (
                <StoryText key={a.id} a={a} className="border-t border-rule pt-5" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───── Kişiselleştirilmiş öneriler (yalnızca üyeler) ───── */}
      <PersonalizedRail />

      {/* ───── VII. Yeni Yayınlananlar + Çok Okunanlar ───── */}
      <section className="container-kb mt-24" aria-label="Yeni yayınlananlar ve çok okunanlar">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeading numeral="VII" title="Yeni Yayınlananlar" lede="Kronolojik sırayla son yazılar." href="/kesfet" />
            <div className="mt-6">
              {latest.map((a) => (
                <StoryIndex key={a.id} a={a} />
              ))}
            </div>
          </div>
          <aside className="lg:col-span-4" aria-labelledby="cok-okunanlar">
            <div className="lg:sticky lg:top-24">
              <div className="rule-double pt-4">
                <h2 id="cok-okunanlar" className="font-serif text-[1.65rem]">
                  Çok Okunanlar
                </h2>
                <p className="mt-1 text-sm text-ink-3">Okurlarımızın en çok ilgi gösterdiği yazılar.</p>
              </div>
              <div className="mt-6">
                {popular.map((a, i) => (
                  <StoryRanked key={a.id} a={a} rank={i + 1} />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ───── Kutlu Bilge'den Bir Düşünce ───── */}
      <section className="container-kb mt-28" aria-labelledby="gunun-dusuncesi">
        <div className="grid border-y border-ink lg:grid-cols-12">
          <figure className="px-2 py-14 text-center sm:px-10 lg:col-span-8 lg:border-r lg:border-rule lg:py-20">
            <h2 id="gunun-dusuncesi" className="kicker">Kutlu Bilge&apos;den bir düşünce</h2>
            <blockquote className="mx-auto mt-8 max-w-3xl font-serif text-[clamp(1.6rem,3.2vw,2.6rem)] italic leading-[1.22] tracking-[-0.01em]">
              “{thought.text}”
            </blockquote>
            <figcaption className="mt-7 text-sm text-ink-2">
              <span className="font-semibold">{thought.author}</span>
              <span className="text-ink-3"> · {thought.source}</span>
            </figcaption>
            <Ornament className="mt-10" />
          </figure>
          <div className="flex flex-col justify-between gap-8 border-t border-rule px-2 py-12 sm:px-10 lg:col-span-4 lg:border-t-0 lg:py-20">
            <div>
              <p className="kicker flex items-center gap-2">
                <StarMark className="h-3 w-3" /> Günün bilgisi · {fact.topic}
              </p>
              <p className="mt-5 font-serif text-[1.35rem] leading-snug">{fact.text}</p>
            </div>
            <Link href="/rastgele" prefetch={false} className="btn btn-ghost self-start">
              <IconShuffle size={16} /> Rastgele bir yazı keşfet
            </Link>
          </div>
        </div>
      </section>

      {/* ───── VIII. Bülten ───── */}
      <section className="container-kb mt-28" aria-labelledby="bulten-baslik">
        <div className="relative border border-ink p-1.5">
          <div className="grid gap-10 border border-rule bg-paper-2/50 px-6 py-12 sm:px-12 lg:grid-cols-12 lg:items-center lg:py-16">
            <div className="lg:col-span-6">
              <p className="kicker">VIII · Bülten</p>
              <h2 id="bulten-baslik" className="display-l mt-3">
                Kutlu Bilge Mektubu
              </h2>
              <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-ink-2">
                Yeni yazılar, editörün notları ve haftanın sorusu; gürültüden uzak, okunmaya değer bir seçki olarak e-postanızda.
              </p>
            </div>
            <div className="lg:col-span-6">
              <NewsletterForm source="anasayfa" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
