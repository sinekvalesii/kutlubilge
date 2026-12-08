import type { Metadata } from "next";
import { PanelNav } from "@/components/panel/panel-nav";
import { requireSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: { default: "Kontrol paneli", template: "%s — Kontrol paneli — Kutlu Bilge" },
  robots: { index: false, follow: false },
};

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  // Her panel sayfası ayrıca kendi oturum kontrolünü yapar; burası gezinme kabuğudur.
  const { profile } = await requireSession("/panel");
  return (
    <div className="container-kb py-8 sm:py-12">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <aside className="lg:col-span-3">
          <PanelNav
            profile={{ username: profile.username, full_name: profile.full_name, avatar_url: profile.avatar_url, role: profile.role }}
          />
        </aside>
        <div className="min-w-0 lg:col-span-9">{children}</div>
      </div>
    </div>
  );
}
