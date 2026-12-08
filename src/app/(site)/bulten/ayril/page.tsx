import Link from "next/link";
import type { Metadata } from "next";
import { UnsubscribeForm } from "@/components/unsubscribe-form";
import { StaticPage } from "@/components/static/static-page";

export const metadata: Metadata = { title: "Bültenden ayrıl", robots: { index: false, follow: false } };

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ anahtar?: string }> }) {
  const { anahtar } = await searchParams;
  const valid = Boolean(anahtar && /^[0-9a-f-]{36}$/i.test(anahtar));
  return (
    <StaticPage plain kicker="Kutlu Bilge Mektubu" title="Bültenden ayrıl">
      <div className="max-w-xl">
        {valid ? (
          <UnsubscribeForm token={anahtar!} />
        ) : (
          <p className="text-ink-2">
            Ayrılma bağlantısı eksik ya da hatalı. Üyeyseniz tercihinizi <Link href="/panel/bulten" className="link-inline">panelden</Link>{" "}
            değiştirebilirsiniz.
          </p>
        )}
      </div>
    </StaticPage>
  );
}
