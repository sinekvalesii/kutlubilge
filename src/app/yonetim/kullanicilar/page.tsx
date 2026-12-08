import Link from "next/link";
import type { Metadata } from "next";
import { setUserBan, setUserRole } from "@/app/actions/admin";
import { ActionButton, SelectAction } from "@/components/admin/action-form";
import { Avatar, EmptyState, Pagination } from "@/components/ui";
import { requireRole } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { ROLE_LABELS } from "@/lib/roles";
import type { UserRole } from "@/lib/types";

export const metadata: Metadata = { title: "Kullanıcılar" };

const PAGE = 30;
const ROLES: UserRole[] = ["admin", "editor", "yazar", "uye"];

interface Row {
  id: string;
  username: string;
  full_name: string;
  avatar_url: string | null;
  role: UserRole;
  is_banned: boolean;
  is_system: boolean;
  created_at: string;
}

export default async function UsersAdmin({ searchParams }: { searchParams: Promise<{ q?: string; rol?: string; sayfa?: string }> }) {
  const sp = await searchParams;
  const { supabase, user } = await requireRole(["admin"], "/yonetim/kullanicilar");
  const q = (sp.q ?? "").replace(/[%_*\\(),."']/g, " ").trim().slice(0, 60);
  const rol = ROLES.includes(sp.rol as UserRole) ? (sp.rol as UserRole) : null;
  const page = Math.max(1, Number.parseInt(sp.sayfa ?? "1", 10) || 1);

  let query = supabase
    .from("profiles")
    .select("id, username, full_name, avatar_url, role, is_banned, is_system, created_at", { count: "exact" });
  if (q) query = query.or(`username.ilike.%${q}%,full_name.ilike.%${q}%`);
  if (rol) query = query.eq("role", rol);
  const { data, count } = await query.order("created_at", { ascending: false }).range((page - 1) * PAGE, page * PAGE - 1);
  const rows = (data ?? []) as Row[];

  const hrefFor = (p: number) =>
    `/yonetim/kullanicilar?${new URLSearchParams({ ...(q ? { q } : {}), ...(rol ? { rol } : {}), ...(p > 1 ? { sayfa: String(p) } : {}) })}`;

  return (
    <div className="space-y-6">
      <header>
        <p className="kicker">Topluluk</p>
        <h1 className="display-l mt-2">Kullanıcılar</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-3">
          Roller: <strong>Yönetici</strong> her şeyi yönetir; <strong>Editör</strong> yazıları yayımlar ve içerikleri denetler;{" "}
          <strong>Yazar</strong> taslak yazar ve incelemeye gönderir; <strong>Üye</strong> okur, yorumlar ve paylaşır. Askıya alınan
          hesaplar okumaya devam edebilir ama etkileşim kuramaz. Toplam {count ?? 0} kayıt.
        </p>
      </header>

      <form role="search" className="flex flex-wrap items-end gap-3 border-y border-rule py-4">
        <label className="min-w-[14rem] flex-1">
          <span className="field-label">Ad ya da kullanıcı adı</span>
          <input name="q" defaultValue={q} className="field-box py-2" />
        </label>
        <label>
          <span className="field-label">Rol</span>
          <select name="rol" defaultValue={rol ?? ""} className="field-box py-2 pr-8">
            <option value="">Tümü</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {ROLE_LABELS[r]}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn btn-ghost btn-sm">
          Süz
        </button>
      </form>

      {rows.length === 0 ? (
        <EmptyState title="Kullanıcı bulunamadı" />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[44rem] text-sm">
            <thead>
              <tr className="border-b border-ink text-left text-[0.7rem] uppercase tracking-[0.12em] text-ink-3">
                <th className="py-2.5 pr-4 font-semibold">Üye</th>
                <th className="py-2.5 pr-4 font-semibold">Rol</th>
                <th className="py-2.5 pr-4 font-semibold">Durum</th>
                <th className="py-2.5 font-semibold">Katılım</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((u) => {
                const self = u.id === user.id;
                return (
                  <tr key={u.id} className="border-b border-rule">
                    <td className="py-3 pr-4">
                      <Link href={`/uye/${u.username}`} target="_blank" className="flex items-center gap-3">
                        <Avatar src={u.avatar_url} name={u.full_name} size={34} />
                        <span>
                          <span className="block font-medium hover:underline">
                            {u.full_name} {self && <span className="text-xs text-ink-3">(siz)</span>}
                          </span>
                          <span className="block text-xs text-ink-3">
                            @{u.username}
                            {u.is_system && " · sistem profili"}
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td className="py-3 pr-4">
                      <SelectAction
                        action={setUserRole}
                        fields={{ id: u.id }}
                        name="role"
                        value={u.role}
                        label={`${u.full_name} rolü`}
                        disabled={self}
                        options={ROLES.map((r) => ({ value: r, label: ROLE_LABELS[r] }))}
                        confirmMessages={{ admin: `${u.full_name} yönetici yapılsın mı? Yöneticiler her şeyi değiştirebilir.` }}
                      />
                    </td>
                    <td className="py-3 pr-4">
                      {self || u.is_system ? (
                        <span className="text-xs text-ink-3">—</span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className={u.is_banned ? "text-xs font-semibold text-danger" : "text-xs text-success"}>
                            {u.is_banned ? "Askıda" : "Etkin"}
                          </span>
                          <ActionButton
                            action={setUserBan}
                            fields={{ id: u.id, value: u.is_banned ? "0" : "1" }}
                            confirm={u.is_banned ? undefined : `${u.full_name} askıya alınsın mı? Yorum, paylaşım ve beğeni yapamaz.`}
                            className="btn btn-quiet btn-sm"
                          >
                            {u.is_banned ? "Etkinleştir" : "Askıya al"}
                          </ActionButton>
                        </div>
                      )}
                    </td>
                    <td className="whitespace-nowrap py-3 text-xs text-ink-3">{formatDate(u.created_at)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <Pagination page={page} totalPages={Math.ceil((count ?? 0) / PAGE)} hrefFor={hrefFor} />
    </div>
  );
}
