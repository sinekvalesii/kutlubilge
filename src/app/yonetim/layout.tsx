import Link from "next/link";
import type { Metadata } from "next";
import { AdminNav } from "@/components/admin/admin-nav";
import { Emblem } from "@/components/brand";
import { ThemeToggle } from "@/components/theme";
import { Avatar } from "@/components/ui";
import { requireRole } from "@/lib/auth";
import { ROLE_LABELS } from "@/lib/roles";

export const metadata: Metadata = {
  title: { default: "Yönetim", template: "%s — Yönetim — Kutlu Bilge" },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Kabuk için ilk kontrol; her sayfa ve her sunucu eylemi kendi rol denetimini ayrıca yapar.
  const { profile } = await requireRole(["admin", "editor", "yazar"], "/yonetim");
  return (
    <div className="min-h-dvh bg-paper">
      <a href="#yonetim-icerik" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
        İçeriğe geç
      </a>
      <header className="sticky top-0 z-40 border-b border-ink bg-paper/95 backdrop-blur">
        <div className="flex h-14 items-center gap-4 px-4 sm:px-6">
          <Link href="/yonetim" className="flex items-center gap-2.5">
            <Emblem className="h-7 w-7 text-bronze" />
            <span className="font-serif text-lg leading-none">Kutlu Bilge</span>
            <span className="hidden text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink-3 sm:inline">Yönetim</span>
          </Link>
          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            <Link href="/" className="hidden text-sm font-semibold text-ink-2 hover:text-ink sm:inline">
              Siteye dön
            </Link>
            <ThemeToggle />
            <Link href={`/uye/${profile.username}`} className="flex items-center gap-2">
              <Avatar src={profile.avatar_url} name={profile.full_name} size={30} />
              <span className="hidden text-left text-xs leading-tight md:block">
                <span className="block font-semibold">{profile.full_name}</span>
                <span className="block text-ink-3">{ROLE_LABELS[profile.role]}</span>
              </span>
            </Link>
          </div>
        </div>
      </header>
      <div className="lg:grid lg:grid-cols-[15rem_1fr]">
        <aside className="border-b border-rule px-3 py-3 lg:sticky lg:top-14 lg:h-[calc(100dvh-3.5rem)] lg:overflow-y-auto lg:border-b-0 lg:border-r lg:px-4 lg:py-8">
          <AdminNav role={profile.role} />
          <p className="mt-10 hidden px-3 text-[0.7rem] leading-relaxed text-ink-3 lg:block">
            Kutlu Bilge yayın sistemi · selcukyus
          </p>
        </aside>
        <main id="yonetim-icerik" className="min-w-0 px-4 py-8 sm:px-8 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
