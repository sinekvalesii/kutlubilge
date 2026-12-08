"use client";

import Link from "next/link";
import { useEffect } from "react";

export function ErrorView({ error, reset, home = "/" }: { error: Error & { digest?: string }; reset: () => void; home?: string }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="container-kb py-20">
      <div className="mx-auto max-w-xl border-t-[3px] border-double border-ink pt-8">
        <p className="kicker">Beklenmeyen bir hata</p>
        <h1 className="display-l mt-3">Sayfa şu an yüklenemedi</h1>
        <p className="mt-4 text-ink-2">
          Geçici bir sorun olabilir. Yeniden denemeyi deneyin; sorun sürerse bize bildirin.
          {error.digest && <span className="mt-2 block text-xs text-ink-3">Hata kodu: {error.digest}</span>}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn btn-primary">
            Yeniden dene
          </button>
          <Link href={home} className="btn btn-ghost">
            Ana sayfaya dön
          </Link>
        </div>
      </div>
    </div>
  );
}
