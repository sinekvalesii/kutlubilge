import type { Metadata } from "next";
import { ProfileForm } from "@/components/panel/profile-form";
import { requireSession } from "@/lib/auth";
import { getCategories } from "@/lib/data/categories";

export const metadata: Metadata = { title: "Profili düzenle" };

export default async function EditProfilePage() {
  const { profile } = await requireSession("/panel/profil");
  const categories = await getCategories();
  return (
    <div>
      <p className="kicker">Hesap</p>
      <h1 className="display-l mt-3">Profili düzenle</h1>
      <p className="mt-3 max-w-xl text-ink-2">Profiliniz herkese açıktır. E-posta adresiniz hiçbir zaman profilde gösterilmez.</p>
      <div className="mt-10 max-w-3xl">
        <ProfileForm profile={profile} categories={categories.map((c) => ({ slug: c.slug, name: c.name, numeral: c.numeral }))} />
      </div>
    </div>
  );
}
