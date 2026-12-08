"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { IconBell, IconBookmark, IconClock, IconFeather, IconGrid, IconMail, IconSettings, IconUser } from "@/components/icons";
import { Avatar } from "@/components/ui";
import { ROLE_LABELS } from "@/lib/roles";
import type { UserRole } from "@/lib/types";
import { cn } from "@/lib/utils";

const LINKS: Array<{ href: string; label: string; icon: ReactNode }> = [
  { href: "/panel", label: "Genel bakış", icon: <IconGrid size={17} /> },
  { href: "/panel/okuma-listesi", label: "Okuma listem", icon: <IconBookmark size={17} /> },
  { href: "/panel/gecmis", label: "Okuma geçmişi", icon: <IconClock size={17} /> },
  { href: "/panel/bildirimler", label: "Bildirimler", icon: <IconBell size={17} /> },
  { href: "/panel/profil", label: "Profili düzenle", icon: <IconUser size={17} /> },
  { href: "/panel/bulten", label: "Bülten tercihi", icon: <IconMail size={17} /> },
  { href: "/panel/hesap", label: "Hesap ve güvenlik", icon: <IconSettings size={17} /> },
];

export function PanelNav({
  profile,
}: {
  profile: { username: string; full_name: string; avatar_url: string | null; role: UserRole };
}) {
  const pathname = usePathname();
  const staff = profile.role !== "uye";
  return (
    <nav aria-label="Kontrol paneli" className="lg:sticky lg:top-28">
      <Link href={`/uye/${profile.username}`} className="group hidden items-center gap-3 border-b border-rule pb-5 lg:flex">
        <Avatar src={profile.avatar_url} name={profile.full_name} size={48} />
        <span className="min-w-0">
          <span className="block truncate font-serif text-lg leading-tight group-hover:underline">{profile.full_name}</span>
          <span className="block truncate text-xs text-ink-3">
            @{profile.username} · {ROLE_LABELS[profile.role]}
          </span>
        </span>
      </Link>
      <ul className="scrollbar-none -mx-1 flex gap-1 overflow-x-auto px-1 lg:mx-0 lg:mt-4 lg:flex-col lg:gap-0 lg:px-0">
        {LINKS.map((l) => {
          const active = l.href === "/panel" ? pathname === "/panel" : pathname.startsWith(l.href);
          return (
            <li key={l.href} className="shrink-0">
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 whitespace-nowrap px-3 py-2.5 text-sm transition-colors lg:border-l-2 lg:px-4",
                  active
                    ? "bg-ink text-paper lg:border-bronze lg:bg-paper-2 lg:text-ink"
                    : "text-ink-2 hover:text-ink lg:border-transparent lg:hover:bg-paper-2",
                )}
              >
                <span className={cn("hidden lg:inline", active ? "text-bronze" : "text-ink-3")}>{l.icon}</span>
                {l.label}
              </Link>
            </li>
          );
        })}
        {staff && (
          <li className="shrink-0 lg:mt-4 lg:border-t lg:border-rule lg:pt-4">
            <Link
              href="/yonetim"
              className="flex items-center gap-3 whitespace-nowrap px-3 py-2.5 text-sm font-semibold text-bronze hover:text-ink lg:px-4"
            >
              <span className="hidden lg:inline">
                <IconFeather size={17} />
              </span>
              Yönetim paneli
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
