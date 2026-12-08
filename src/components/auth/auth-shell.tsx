import Link from "next/link";
import type { ReactNode } from "react";
import { Emblem, StarMark } from "@/components/brand";
import { isSupabaseConfigured } from "@/lib/env";
import { Notice } from "@/components/ui";

const BENEFITS = [
  "Yazıları beğenin ve kişisel okuma listenize kaydedin",
  "Yazarları ve okurları takip edin, yorumlara katılın",
  "Toplulukta düşüncelerinizi, keşiflerinizi ve sorularınızı paylaşın",
  "Okuma geçmişinize göre size özel öneriler alın",
];

export function AuthShell({
  kicker,
  title,
  lede,
  children,
  aside = "benefits",
}: {
  kicker: string;
  title: string;
  lede?: string;
  children: ReactNode;
  aside?: "benefits" | "quote";
}) {
  return (
    <div className="container-kb py-10 sm:py-16">
      <div className="grid overflow-hidden border border-ink lg:grid-cols-12">
        <div className="px-6 py-10 sm:px-12 sm:py-14 lg:col-span-7">
          <p className="kicker">{kicker}</p>
          <h1 className="display-l mt-3">{title}</h1>
          {lede && <p className="mt-3 max-w-md text-ink-2">{lede}</p>}
          {!isSupabaseConfigured && (
            <Notice className="mt-6 max-w-md">
              Üyelik sistemi, site Supabase veritabanına bağlandığında etkinleşecek. Kurulum adımları için proje belgelerine
              bakın.
            </Notice>
          )}
          <div className="mt-8 max-w-md">{children}</div>
        </div>
        <aside className="band-night relative hidden overflow-hidden lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:p-12">
          <Emblem className="pointer-events-none absolute -bottom-24 -right-24 h-[26rem] w-[26rem] text-white/[0.05]" />
          <div className="relative">
            <Emblem className="h-12 w-12 text-bronze" />
            {aside === "benefits" ? (
              <>
                <p className="mt-8 font-serif text-[1.9rem] leading-tight">Okumak bir başlangıç; düşünmek bir yolculuk.</p>
                <ul className="mt-8 space-y-4 text-[0.95rem] text-ink-2">
                  {BENEFITS.map((b) => (
                    <li key={b} className="flex gap-3">
                      <StarMark className="mt-1 h-3.5 w-3.5 shrink-0 text-bronze" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <blockquote className="mt-8">
                <p className="font-serif text-[1.8rem] italic leading-snug">“Bütün insanlar doğaları gereği bilmek ister.”</p>
                <footer className="mt-4 text-sm text-ink-3">Aristoteles, Metafizik</footer>
              </blockquote>
            )}
          </div>
          <p className="relative mt-12 text-xs text-ink-3">
            Herkese açık bütün yazılar üyelik olmadan okunabilir.{" "}
            <Link href="/" className="underline underline-offset-2 hover:text-ink">
              Okumaya dön
            </Link>
          </p>
        </aside>
      </div>
    </div>
  );
}
