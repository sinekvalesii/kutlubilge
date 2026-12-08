import type { Metadata } from "next";
import { deleteSubscriber } from "@/app/actions/admin";
import { ActionButton } from "@/components/admin/action-form";
import { IconTrash } from "@/components/icons";
import { EmptyState, Notice, Pagination } from "@/components/ui";
import { requireRole } from "@/lib/auth";
import { formatDate, formatNumber } from "@/lib/format";
import { isAdmin } from "@/lib/roles";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Bülten aboneleri" };

const PAGE = 50;

interface Row {
  id: string;
  email: string;
  status: "active" | "unsubscribed";
  source: string | null;
  user_id: string | null;
  created_at: string;
  unsubscribed_at: string | null;
}

export default async function NewsletterAdmin({ searchParams }: { searchParams: Promise<{ durum?: string; sayfa?: string }> }) {
  const sp = await searchParams;
  const { supabase, profile } = await requireRole(["admin", "editor"], "/yonetim/bulten");
  const durum = sp.durum === "ayrilan" ? "unsubscribed" : sp.durum === "tumu" ? null : "active";
  const page = Math.max(1, Number.parseInt(sp.sayfa ?? "1", 10) || 1);

  let query = supabase.from("newsletter_subscribers").select("id, email, status, source, user_id, created_at, unsubscribed_at", { count: "exact" });
  if (durum) query = query.eq("status", durum);
  const [{ data, count }, active, gone] = await Promise.all([
    query.order("created_at", { ascending: false }).range((page - 1) * PAGE, page * PAGE - 1),
    supabase.from("newsletter_subscribers").select("id", { count: "exact", head: true }).eq("status", "active"),
    supabase.from("newsletter_subscribers").select("id", { count: "exact", head: true }).eq("status", "unsubscribed"),
  ]);
  const rows = (data ?? []) as Row[];
  const tabs = [
    { id: "aktif", label: `Aktif (${formatNumber(active.count ?? 0)})` },
    { id: "ayrilan", label: `Ayrılan (${formatNumber(gone.count ?? 0)})` },
    { id: "tumu", label: "Tümü" },
  ];
  const current = durum === "unsubscribed" ? "ayrilan" : durum === null ? "tumu" : "aktif";

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="kicker">Kutlu Bilge Mektubu</p>
          <h1 className="display-l mt-2">Bülten aboneleri</h1>
        </div>
        <a href="/yonetim/bulten/disa-aktar" className="btn btn-ghost btn-sm" download>
          CSV olarak indir
        </a>
      </header>
      <Notice>
        Abonelikler ve ayrılma bağlantıları sistemde çalışır durumda. Bültenin e-postayla gönderilmesi için bir e-posta gönderim servisi
        (ör. Resend, Postmark, Brevo) bağlanmalıdır; bağlanana kadar listeyi CSV olarak dışa aktarıp kullandığınız araçla gönderebilirsiniz.
        Her abonenin kendine özel ayrılma bağlantısı: <code className="text-xs">/bulten/ayril?anahtar=…</code>
      </Notice>
      <nav aria-label="Durum" className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <a key={t.id} href={`/yonetim/bulten${t.id === "aktif" ? "" : `?durum=${t.id}`}`} className="chip" aria-current={current === t.id ? "true" : undefined}>
            {t.label}
          </a>
        ))}
      </nav>
      {rows.length === 0 ? (
        <EmptyState title="Kayıt yok" />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] text-sm">
            <thead>
              <tr className="border-b border-ink text-left text-[0.7rem] uppercase tracking-[0.12em] text-ink-3">
                <th className="py-2.5 pr-4 font-semibold">E-posta</th>
                <th className="py-2.5 pr-4 font-semibold">Durum</th>
                <th className="py-2.5 pr-4 font-semibold">Kaynak</th>
                <th className="py-2.5 pr-4 font-semibold">Kayıt</th>
                <th className="py-2.5" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-rule">
                  <td className="py-2.5 pr-4">
                    {r.email}
                    {r.user_id && <span className="ml-2 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-bronze">Üye</span>}
                  </td>
                  <td className={cn("py-2.5 pr-4 text-xs", r.status === "active" ? "text-success" : "text-ink-3")}>
                    {r.status === "active" ? "Aktif" : `Ayrıldı · ${formatDate(r.unsubscribed_at)}`}
                  </td>
                  <td className="py-2.5 pr-4 text-xs text-ink-3">{r.source ?? "—"}</td>
                  <td className="whitespace-nowrap py-2.5 pr-4 text-xs text-ink-3">{formatDate(r.created_at)}</td>
                  <td className="py-1.5 text-right">
                    {isAdmin(profile.role) && (
                      <ActionButton
                        action={deleteSubscriber}
                        fields={{ id: r.id }}
                        confirm={`${r.email} listeden kalıcı olarak silinsin mi?`}
                        className="btn btn-quiet btn-sm text-danger"
                      >
                        <IconTrash size={14} />
                        <span className="sr-only">Sil: {r.email}</span>
                      </ActionButton>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination
        page={page}
        totalPages={Math.ceil((count ?? 0) / PAGE)}
        hrefFor={(p) => `/yonetim/bulten?${new URLSearchParams({ ...(current !== "aktif" ? { durum: current } : {}), ...(p > 1 ? { sayfa: String(p) } : {}) })}`}
      />
    </div>
  );
}
