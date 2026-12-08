"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Emblem, Logo, Wordmark } from "@/components/brand";
import { IconClose, IconGrid, IconMenu, IconSearch, IconShuffle } from "@/components/icons";
import { ThemeToggle } from "@/components/theme";
import { useAuth } from "@/components/providers";
import { SITE_TAGLINE } from "@/lib/env";
import { cn } from "@/lib/utils";
import { SearchDialog } from "./search-dialog";
import { UserArea, MobileAccountLinks } from "./user-area";

export interface NavCategory {
  slug: string;
  name: string;
  numeral: string | null;
  description: string | null;
  show_in_nav: boolean;
}

const STATIC_NAV = [
  { href: "/kesfet", label: "Keşfet" },
  { href: "/topluluk", label: "Topluluk" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderChrome({
  categories,
  dateLabel,
  thought,
}: {
  categories: NavCategory[];
  dateLabel: string;
  thought: { text: string; author: string };
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sectionsOpen, setSectionsOpen] = useState(false);
  const navCategories = categories.filter((c) => c.show_in_nav);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 180);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sayfa değiştiğinde açık panelleri kapat
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setSearchOpen(false);
    setSectionsOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isAdmin = pathname.startsWith("/yonetim");

  return (
    <>
      <a
        href="#icerik"
        className="sr-only z-[80] bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        İçeriğe geç
      </a>

      {/* ───── Masaüstü künye ───── */}
      {!isAdmin && (
        <div className="hidden lg:block">
          <div className="border-b border-rule">
            <div className="container-kb flex h-9 items-center justify-between text-[0.75rem] text-ink-3">
              <span className="first-letter:uppercase">{dateLabel}</span>
              <p className="max-w-[62ch] truncate italic">
                <span className="not-italic font-semibold uppercase tracking-[0.12em] text-bronze">Günün düşüncesi · </span>
                “{thought.text}” — {thought.author}
              </p>
              <Link href="/rastgele" className="inline-flex items-center gap-1.5 hover:text-ink" prefetch={false}>
                <IconShuffle size={14} /> Rastgele bir yazı
              </Link>
            </div>
          </div>
          <div className="container-kb flex flex-col items-center py-7">
            <Link href="/" className="group flex flex-col items-center gap-3" aria-label="Kutlu Bilge — Ana sayfa">
              <Emblem className="h-11 w-11 text-bronze transition-transform duration-1000 ease-[var(--ease-editorial)] group-hover:rotate-45" />
              <Wordmark size="lg" />
            </Link>
            <p className="mt-3 font-serif text-[0.98rem] italic text-ink-2">{SITE_TAGLINE}</p>
          </div>
        </div>
      )}

      {/* ───── Yapışkan gezinme çubuğu ───── */}
      <div
        className={cn(
          "sticky top-0 z-40 border-y border-ink bg-paper/95 backdrop-blur-[6px] supports-[backdrop-filter]:bg-paper/85",
          isAdmin && "border-t-0",
        )}
        data-print="hide"
      >
        <div className="container-kb">
          {/* Mobil üst çubuk */}
          <div className="flex h-14 items-center justify-between lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="-ml-2 grid h-10 w-10 place-items-center text-ink"
              aria-label="Menüyü aç"
              aria-expanded={menuOpen}
            >
              <IconMenu size={22} />
            </button>
            <Logo size="sm" />
            <div className="-mr-2 flex items-center">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="grid h-10 w-10 place-items-center text-ink"
                aria-label="Ara"
              >
                <IconSearch size={20} />
              </button>
              <UserArea compact />
            </div>
          </div>

          {/* Masaüstü gezinme */}
          <div className="hidden h-[3.25rem] items-center gap-6 lg:flex">
            <div
              className={cn(
                "flex items-center overflow-hidden transition-all duration-500 ease-[var(--ease-editorial)]",
                scrolled || isAdmin ? "w-[11.5rem] opacity-100" : "w-0 opacity-0",
              )}
            >
              <Logo size="sm" className="shrink-0" />
            </div>
            <nav aria-label="Ana gezinme" className="scrollbar-none flex min-w-0 flex-1 items-center gap-5 overflow-x-auto xl:gap-6">
              <NavLink href="/" active={isActive(pathname, "/")}>
                Ana Sayfa
              </NavLink>
              {navCategories.map((c) => (
                <NavLink key={c.slug} href={`/${c.slug}`} active={isActive(pathname, `/${c.slug}`)}>
                  {c.name}
                </NavLink>
              ))}
              {STATIC_NAV.map((l) => (
                <NavLink key={l.href} href={l.href} active={isActive(pathname, l.href)}>
                  {l.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => setSectionsOpen((v) => !v)}
                className="inline-flex shrink-0 items-center gap-1.5 py-1 text-[0.82rem] font-semibold tracking-[0.02em] text-ink-2 hover:text-ink"
                aria-expanded={sectionsOpen}
                aria-controls="tum-bolumler"
              >
                <IconGrid size={15} /> Tüm bölümler
              </button>
            </nav>
            <div className="flex shrink-0 items-center gap-4">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="group inline-flex items-center gap-2 border border-rule px-3 py-1.5 text-[0.8rem] text-ink-3 transition-colors hover:border-ink hover:text-ink"
                aria-label="Sitede ara"
              >
                <IconSearch size={15} />
                <span>Ara</span>
                <kbd className="hidden font-sans text-[0.68rem] text-ink-3 xl:inline">⌘K</kbd>
              </button>
              <ThemeToggle />
              <UserArea />
            </div>
          </div>
        </div>

        {/* Tüm bölümler paneli */}
        <AnimatePresence>
          {sectionsOpen && (
            <m.div
              id="tum-bolumler"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-x-0 top-full hidden border-b border-ink bg-paper lg:block"
            >
              <div className="container-kb grid grid-cols-4 gap-x-10 gap-y-6 py-8">
                {categories.map((c) => (
                  <Link key={c.slug} href={`/${c.slug}`} className="group flex gap-4">
                    <span className="numeral w-8 shrink-0 text-xl">{c.numeral}</span>
                    <span>
                      <span className="link-title font-serif text-lg">{c.name}</span>
                      <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-ink-3">{c.description}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* ───── Mobil menü ───── */}
      <AnimatePresence>
        {menuOpen && (
          <m.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="absolute inset-0 bg-ink/40" onClick={() => setMenuOpen(false)} aria-hidden />
            <m.nav
              aria-label="Mobil menü"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 38 }}
              className="absolute inset-y-0 left-0 flex w-[min(25rem,92vw)] flex-col overflow-y-auto bg-paper"
            >
              <div className="flex h-14 items-center justify-between border-b border-ink px-5">
                <Logo size="sm" />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="-mr-2 grid h-10 w-10 place-items-center"
                  aria-label="Menüyü kapat"
                >
                  <IconClose size={22} />
                </button>
              </div>
              <div className="px-5 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setSearchOpen(true);
                  }}
                  className="flex w-full items-center gap-3 border border-rule px-4 py-3 text-left text-sm text-ink-3"
                >
                  <IconSearch size={18} /> Yazı, yazar ya da konu arayın
                </button>
              </div>
              <MobileSection title="Bölümler">
                <ul>
                  {categories.map((c, i) => (
                    <m.li
                      key={c.slug}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 + i * 0.025 }}
                    >
                      <Link
                        href={`/${c.slug}`}
                        className={cn(
                          "flex items-baseline gap-4 border-b border-rule py-3",
                          isActive(pathname, `/${c.slug}`) && "text-bronze",
                        )}
                      >
                        <span className="numeral w-7 text-base">{c.numeral}</span>
                        <span className="font-serif text-[1.35rem] leading-tight">{c.name}</span>
                      </Link>
                    </m.li>
                  ))}
                </ul>
              </MobileSection>
              <MobileSection title="Platform">
                <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
                  <Link href="/" className="border border-rule px-3 py-3">Ana Sayfa</Link>
                  <Link href="/kesfet" className="border border-rule px-3 py-3">Keşfet</Link>
                  <Link href="/topluluk" className="border border-rule px-3 py-3">Topluluk</Link>
                  <Link href="/rastgele" prefetch={false} className="border border-rule px-3 py-3">Rastgele yazı</Link>
                </div>
              </MobileSection>
              <MobileSection title="Hesap">
                <MobileAccountLinks />
              </MobileSection>
              <div className="mt-auto border-t border-rule px-5 py-6">
                <ThemeToggle withLabel />
                <p className="mt-6 font-serif text-[0.95rem] italic leading-relaxed text-ink-2">“{thought.text}”</p>
                <p className="mt-1 text-xs text-ink-3">— {thought.author}</p>
              </div>
            </m.nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative shrink-0 py-1 text-[0.82rem] font-semibold tracking-[0.02em] transition-colors",
        active ? "text-ink" : "text-ink-2 hover:text-ink",
      )}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "absolute -bottom-[0.95rem] left-0 h-[3px] bg-bronze transition-all duration-500 ease-[var(--ease-editorial)]",
          active ? "w-full" : "w-0",
        )}
      />
    </Link>
  );
}

function MobileSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="px-5 pt-7">
      <h2 className="kicker mb-3">{title}</h2>
      {children}
    </section>
  );
}

export function useIsAuthed() {
  const { state } = useAuth();
  return state.status === "auth";
}
