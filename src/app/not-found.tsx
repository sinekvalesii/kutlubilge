import Link from "next/link";
import { Emblem } from "@/components/brand";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="icerik" className="container-narrow flex flex-1 flex-col items-center py-24 text-center">
        <Emblem className="h-14 w-14 text-bronze" />
        <p className="kicker mt-8">Hata 404</p>
        <h1 className="display-l mt-4">Bu sayfa haritada yok</h1>
        <p className="dek mt-5 max-w-lg text-xl">
          Aradığınız yazı taşınmış, kaldırılmış ya da hiç yazılmamış olabilir. Ama keşfedilecek başka çok şey var.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Ana sayfaya dön
          </Link>
          <Link href="/kesfet" className="btn btn-ghost">
            Keşfet
          </Link>
          <Link href="/rastgele" prefetch={false} className="btn btn-ghost">
            Rastgele bir yazı
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
