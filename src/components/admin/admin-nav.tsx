"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  IconChart,
  IconComment,
  IconInbox,
  IconEdit,
  IconLayers,
  IconList,
  IconMail,
  IconPlus,
  IconStar,
  IconTag,
  IconUsers,
} from "@/components/icons";
import type { UserRole } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Item {
  href: string;
  label: string;
  icon: ReactNode;
  roles: UserRole[];
  exact?: boolean;
}

const ALL: UserRole[] = ["admin", "editor", "yazar"];
const ED: UserRole[] = ["admin", "editor"];

export const ADMIN_LINKS: Array<{ group: string; items: Item[] }> = [
  {
    group: "Yayın",
    items: [
      { href: "/yonetim", label: "Genel bakış", icon: <IconChart size={17} />, roles: ALL, exact: true },
      { href: "/yonetim/makaleler", label: "Yazılar", icon: <IconList size={17} />, roles: ALL, exact: true },
      { href: "/yonetim/makaleler/yeni", label: "Yeni yazı", icon: <IconPlus size={17} />, roles: ALL },
      { href: "/yonetim/manset", label: "Manşet ve seçki", icon: <IconStar size={17} />, roles: ED },
    ],
  },
  {
    group: "Düzen",
    items: [
      { href: "/yonetim/kategoriler", label: "Kategoriler", icon: <IconLayers size={17} />, roles: ED },
      { href: "/yonetim/etiketler", label: "Etiketler", icon: <IconTag size={17} />, roles: ED },
    ],
  },
  {
    group: "Topluluk",
    items: [
      { href: "/yonetim/yorumlar", label: "Yorumlar", icon: <IconComment size={17} />, roles: ED },
      { href: "/yonetim/topluluk", label: "Paylaşımlar", icon: <IconEdit size={17} />, roles: ED },
      { href: "/yonetim/kullanicilar", label: "Kullanıcılar", icon: <IconUsers size={17} />, roles: ["admin"] },
      { href: "/yonetim/bulten", label: "Bülten aboneleri", icon: <IconMail size={17} />, roles: ED },
      { href: "/yonetim/mesajlar", label: "İletişim mesajları", icon: <IconInbox size={17} />, roles: ED },
    ],
  },
];

export function AdminNav({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const isActive = (i: Item) =>
    i.exact ? pathname === i.href || (i.href === "/yonetim/makaleler" && /^\/yonetim\/makaleler\/[0-9a-f-]{36}/.test(pathname)) : pathname.startsWith(i.href);

  return (
    <nav aria-label="Yönetim menüsü">
      <ul className="scrollbar-none flex gap-1 overflow-x-auto lg:hidden">
        {ADMIN_LINKS.flatMap((g) => g.items)
          .filter((i) => i.roles.includes(role))
          .map((i) => (
            <li key={i.href} className="shrink-0">
              <Link
                href={i.href}
                aria-current={isActive(i) ? "page" : undefined}
                className={cn("block px-3 py-2 text-sm", isActive(i) ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2")}
              >
                {i.label}
              </Link>
            </li>
          ))}
      </ul>
      <div className="hidden space-y-7 lg:block">
        {ADMIN_LINKS.map((g) => {
          const items = g.items.filter((i) => i.roles.includes(role));
          if (!items.length) return null;
          return (
            <div key={g.group}>
              <p className="px-3 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink-3">{g.group}</p>
              <ul className="mt-2 space-y-0.5">
                {items.map((i) => (
                  <li key={i.href}>
                    <Link
                      href={i.href}
                      aria-current={isActive(i) ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 border-l-2 px-3 py-2 text-sm transition-colors",
                        isActive(i) ? "border-bronze bg-paper-2 font-semibold text-ink" : "border-transparent text-ink-2 hover:bg-paper-2 hover:text-ink",
                      )}
                    >
                      <span className={isActive(i) ? "text-bronze" : "text-ink-3"}>{i.icon}</span>
                      {i.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
