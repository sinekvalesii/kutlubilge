"use client";

import { useEffect, useState } from "react";
import { useAuth, useToast } from "./providers";
import { getBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export function FollowButton({
  profileId,
  username,
  className,
  onChange,
}: {
  profileId: string;
  username: string;
  className?: string;
  onChange?: (delta: number) => void;
}) {
  const { state } = useAuth();
  const toast = useToast();
  const [following, setFollowing] = useState<boolean | null>(null);
  const [pending, setPending] = useState(false);
  const userId = state.status === "auth" ? state.userId : null;

  useEffect(() => {
    if (!userId) return;
    const supabase = getBrowserClient();
    if (!supabase) return;
    void supabase
      .from("follows")
      .select("follower_id")
      .eq("follower_id", userId)
      .eq("following_id", profileId)
      .maybeSingle()
      .then(({ data }) => setFollowing(Boolean(data)));
  }, [userId, profileId]);

  if (userId === profileId) return null;

  const toggle = async () => {
    if (state.status === "disabled") return toast("Takip özelliği, veritabanı bağlandığında etkinleşecek.");
    if (!userId) return toast("Takip etmek için giriş yapın — buraya tıklayın.", "default", `/giris?next=/uye/${username}`);
    const supabase = getBrowserClient()!;
    setPending(true);
    const next = !following;
    const { error } = next
      ? await supabase.from("follows").insert({ follower_id: userId, following_id: profileId })
      : await supabase.from("follows").delete().eq("follower_id", userId).eq("following_id", profileId);
    setPending(false);
    if (error && error.code !== "23505") return toast("İşlem tamamlanamadı.", "error");
    setFollowing(next);
    onChange?.(next ? 1 : -1);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={pending}
      aria-pressed={Boolean(following)}
      className={cn("btn btn-sm min-w-[7.5rem]", following ? "btn-ghost" : "btn-primary", className)}
    >
      {following ? "Takip ediliyor" : "Takip et"}
    </button>
  );
}
