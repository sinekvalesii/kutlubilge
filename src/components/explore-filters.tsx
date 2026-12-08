"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useTransition } from "react";
import { IconSearch } from "./icons";
import { cn } from "@/lib/utils";

interface Values {
  q: string;
  kategori: string;
  tarih: string;
  sure: string;
  sirala: string;
  secki: boolean;
}

/**
 * Keşfet filtreleri. JavaScript olmadan da çalışan bir GET formudur;
 * seçim değiştikçe sonuçları kendiliğinden günceller.
 */
export function ExploreFilters({ categories, values }: { categories: Array<{ slug: string; name: string }>; values: Values }) {
  const router = useRouter();
  const params = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, startTransition] = useTransition();

  const submit = () => {
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const next = new URLSearchParams();
    for (const [k, v] of data.entries()) {
      const value = String(v).trim();
      if (value && !(k === "sirala" && value === "yeni")) next.set(k, value);
    }
    const qs = next.toString();
    if (qs === params.toString()) return;
    startTransition(() => router.push(qs ? `/kesfet?${qs}` : "/kesfet", { scroll: false }));
  };

  return (
    <form
      ref={formRef}
      action="/kesfet"
      method="get"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className={cn("mt-10 border-y border-ink transition-opacity", pending && "opacity-70")}
      role="search"
      aria-label="Yazılarda ara ve filtrele"
    >
      <div className="flex items-center gap-3 border-b border-rule py-2">
        <IconSearch size={22} className="text-ink-3" />
        <label htmlFor="kesfet-q" className="sr-only">
          Arama
        </label>
        <input
          id="kesfet-q"
          name="q"
          defaultValue={values.q}
          placeholder="Ne merak ediyorsunuz?"
          className="h-14 flex-1 bg-transparent font-serif text-[1.5rem] placeholder:text-ink-3 focus:outline-none sm:text-[1.8rem]"
          autoComplete="off"
        />
        <button type="submit" className="btn btn-primary btn-sm">
          Ara
        </button>
      </div>

      <div className="grid gap-x-6 gap-y-4 py-4 sm:grid-cols-2 lg:grid-cols-5">
        <Select label="Kategori" name="kategori" defaultValue={values.kategori} onChange={submit}>
          <option value="">Tümü</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </Select>
        <Select label="Yayın tarihi" name="tarih" defaultValue={values.tarih} onChange={submit}>
          <option value="">Her zaman</option>
          <option value="7g">Son 7 gün</option>
          <option value="30g">Son 30 gün</option>
          <option value="1y">Son 1 yıl</option>
        </Select>
        <Select label="Okuma süresi" name="sure" defaultValue={values.sure} onChange={submit}>
          <option value="">Fark etmez</option>
          <option value="kisa">Kısa (5 dk ve altı)</option>
          <option value="orta">Orta (6–12 dk)</option>
          <option value="uzun">Uzun (13 dk ve üzeri)</option>
        </Select>
        <Select label="Sıralama" name="sirala" defaultValue={values.sirala} onChange={submit}>
          <option value="yeni">En yeni</option>
          <option value="okunan">En çok okunan</option>
          <option value="begenilen">En çok beğenilen (popülerlik)</option>
        </Select>
        <label className="flex cursor-pointer items-center gap-3 self-end pb-2.5 text-sm font-semibold">
          <input type="checkbox" name="secki" value="1" defaultChecked={values.secki} onChange={submit} className="h-4 w-4 accent-[var(--bronze)]" />
          Yalnızca editörün seçimi
        </label>
      </div>
    </form>
  );
}

function Select({
  label,
  name,
  defaultValue,
  onChange,
  children,
}: {
  label: string;
  name: string;
  defaultValue: string;
  onChange: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`f-${name}`} className="field-label">
        {label}
      </label>
      <select id={`f-${name}`} name={name} defaultValue={defaultValue} onChange={onChange} className="field-box cursor-pointer py-2.5">
        {children}
      </select>
    </div>
  );
}
