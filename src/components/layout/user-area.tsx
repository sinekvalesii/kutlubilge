"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { IconBookmark, IconFeather, IconLogout, IconSettings, IconUser } from "@/components/icons";
import { useAuth, useToast } from "@/components/providers";
import { Avatar } from "@/components/ui";
import { getBrowserClient } from "@/lib/supabase/client";
import { ROLE_LABELS, isStaff } from "@/lib/roles";
import { cn } from "@/lib/utils";
import { NotificationBell } from "./notification-bell";

export function useSignOut() {
  const router = useRouter();
  const toast = useToast();
  return async () => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    document.cookie = "kb-remember=; Max-Age=0; path=/";
    toast("Oturumunuz kapatıldı.");
    router.push("/");
    router.refresh();
  };
}

export function UserArea({ compact }: { compact?: boolean }) {
  const { state } = useAuth();

  if (state.status === "loading") {
    return <span className={cn("skeleton block rounded-full", compact ? "ml-1 h-8 w-8" : "h-8 w-28")} aria-hidden />;
  }

  if (state.status !== "auth") {
    if (compact) {
      return (
        <Link href="/giris" className="grid h-10 w-10 place-items-center" aria-label="Giriş yap">
          <IconUser size={20} />
        </Link>
      );
    }
    return (
      <div className="flex items-center gap-3 text-[0.82rem] font-semibold">
        <Link href="/giris" className="text-ink-2 hover:text-ink">
          Giriş Yap
        </Link>
        <Link href="/kayit" className="btn btn-primary btn-sm">
          Kayıt Ol
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 sm:gap-3">
      <NotificationBell userId={state.userId} />
      <UserMenu />
    </div>
  );
}

function UserMenu() {
  const { state } = useAuth();
  const signOut = useSignOut();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (state.status !== "auth") return null;
  const p = state.profile;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="grid h-10 w-10 place-items-center"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Hesap menüsü"
      >
        <Avatar src={p?.avatar_url} name={p?.full_name ?? state.email} size={30} />
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            role="menu"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 top-full z-50 mt-2 w-64 border border-ink bg-paper py-2 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.35)]"
          >
            <div className="border-b border-rule px-4 pb-3 pt-1">
              <p className="truncate font-serif text-lg leading-tight">{p?.full_name ?? "Üye"}</p>
              <p className="truncate text-xs text-ink-3">
                @{p?.username}
                {p && p.role !== "uye" && ` · ${ROLE_LABELS[p.role]}`}
              </p>
            </div>
            <MenuLink href={p ? `/uye/${p.username}` : "/panel"} icon={<IconUser size={16} />} onClick={() => setOpen(false)}>
              Profilim
            </MenuLink>
            <MenuLink href="/panel" icon={<IconSettings size={16} />} onClick={() => setOpen(false)}>
              Kontrol paneli
            </MenuLink>
            <MenuLink href="/panel/okuma-listesi" icon={<IconBookmark size={16} />} onClick={() => setOpen(false)}>
              Okuma listem
            </MenuLink>
            {isStaff(p?.role) && (
              <MenuLink href="/yonetim" icon={<IconFeather size={16} />} onClick={() => setOpen(false)}>
                Yönetim paneli
              </MenuLink>
            )}
            <div className="my-1 border-t border-rule" />
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                void signOut();
              }}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-ink-2 hover:bg-paper-2 hover:text-ink"
            >
              <IconLogout size={16} /> Çıkış yap
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MenuLink({
  href,
  icon,
  children,
  onClick,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      role="menuitem"
      onClick={onClick}
      className="flex items-center gap-3 px-4 py-2.5 text-sm text-ink-2 hover:bg-paper-2 hover:text-ink"
    >
      {icon}
      {children}
    </Link>
  );
}

export function MobileAccountLinks() {
  const { state } = useAuth();
  const signOut = useSignOut();
  if (state.status !== "auth") {
    return (
      <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
        <Link href="/giris" className="btn btn-ghost">
          Giriş Yap
        </Link>
        <Link href="/kayit" className="btn btn-primary">
          Kayıt Ol
        </Link>
      </div>
    );
  }
  const p = state.profile;
  return (
    <div className="flex flex-col text-sm">
      <Link href={p ? `/uye/${p.username}` : "/panel"} className="border-b border-rule py-3">Profilim</Link>
      <Link href="/panel" className="border-b border-rule py-3">Kontrol paneli</Link>
      <Link href="/panel/okuma-listesi" className="border-b border-rule py-3">Okuma listem</Link>
      <Link href="/panel/bildirimler" className="border-b border-rule py-3">Bildirimler</Link>
      {isStaff(p?.role) && (
        <Link href="/yonetim" className="border-b border-rule py-3">Yönetim paneli</Link>
      )}
      <button type="button" onClick={() => void signOut()} className="py-3 text-left text-ink-3">
        Çıkış yap
      </button>
    </div>
  );
}
