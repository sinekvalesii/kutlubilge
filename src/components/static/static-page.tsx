import type { ReactNode } from "react";
import { Breadcrumb } from "@/components/ui";

export function StaticPage({
  kicker,
  title,
  lede,
  updated,
  children,
  aside,
  plain,
}: {
  kicker: string;
  title: string;
  lede?: string;
  updated?: string;
  children: ReactNode;
  aside?: ReactNode;
  /** Biçimlendirilmiş metin yerine form vb. için düz içerik alanı */
  plain?: boolean;
}) {
  return (
    <div className="container-kb py-10 sm:py-14">
      <Breadcrumb items={[{ name: "Ana Sayfa", href: "/" }, { name: title }]} />
      <header className="mt-8 max-w-3xl border-b-[3px] border-double border-ink pb-8">
        <p className="kicker">{kicker}</p>
        <h1 className="display-l mt-3">{title}</h1>
        {lede && <p className="dek mt-4 text-[1.25rem] leading-snug">{lede}</p>}
        {updated && <p className="meta mt-4">Son güncelleme: {updated}</p>}
      </header>
      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className={plain ? "min-w-0 lg:col-span-8" : "prose-kb no-dropcap min-w-0 lg:col-span-8"}>{children}</div>
        {aside && <aside className="lg:col-span-4">{aside}</aside>}
      </div>
    </div>
  );
}
