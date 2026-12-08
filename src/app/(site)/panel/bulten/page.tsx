import type { Metadata } from "next";
import { NewsletterPreference } from "@/components/panel/account-forms";
import { requireSession } from "@/lib/auth";

export const metadata: Metadata = { title: "Bülten tercihi" };

export default async function NewsletterPrefPage() {
  const { supabase, user } = await requireSession("/panel/bulten");
  const { data } = await supabase.rpc("my_newsletter_status");
  const status = data === "active" ? "active" : data === "unsubscribed" ? "unsubscribed" : "none";
  return (
    <div>
      <p className="kicker">Kutlu Bilge Mektubu</p>
      <h1 className="display-l mt-3">Bülten tercihi</h1>
      <p className="mt-3 max-w-xl text-ink-2">
        Editörlerin seçtiği yazılar, yeni yayınlar ve okurlardan öne çıkanlar. Yalnızca {user.email} adresine
        gönderilir; dilediğiniz an tek tıkla ayrılabilirsiniz.
      </p>
      <div className="mt-10 max-w-2xl">
        <NewsletterPreference status={status} />
      </div>
    </div>
  );
}
