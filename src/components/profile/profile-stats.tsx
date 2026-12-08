"use client";

import Link from "next/link";
import { useState } from "react";
import { FollowButton } from "@/components/follow-button";
import { useAuth } from "@/components/providers";
import { IconEdit } from "@/components/icons";
import { formatCompact } from "@/lib/format";

/** Profil istatistikleri ve takip düğmesi: takip edildiğinde sayaç anında güncellenir. */
export function ProfileStats({
  profileId,
  username,
  stats,
}: {
  profileId: string;
  username: string;
  stats: { articles: number; posts: number; followers: number; following: number };
}) {
  const { state } = useAuth();
  const [followers, setFollowers] = useState(stats.followers);
  const isSelf = state.status === "auth" && state.userId === profileId;
  const base = `/uye/${username}`;

  const items = [
    { label: "Yazı", value: stats.articles, href: `${base}?sekme=yazilar` },
    { label: "Paylaşım", value: stats.posts, href: `${base}?sekme=paylasimlar` },
    { label: "Takipçi", value: followers, href: `${base}?sekme=takipciler` },
    { label: "Takip", value: stats.following, href: `${base}?sekme=takip` },
  ];

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <ul className="grid grid-cols-4 divide-x divide-rule border-y border-rule sm:flex sm:divide-x-0 sm:border-0" aria-label="Profil istatistikleri">
        {items.map((i) => (
          <li key={i.label} className="sm:mr-9">
            <Link href={i.href} className="group block px-2 py-3 text-center sm:px-0 sm:py-0 sm:text-left" scroll={false}>
              <span className="block font-serif text-[1.6rem] leading-none tabular-nums group-hover:text-bronze">{formatCompact(i.value)}</span>
              <span className="mt-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-3">{i.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      {isSelf ? (
        <Link href="/panel/profil" className="btn btn-ghost btn-sm self-start sm:self-auto">
          <IconEdit size={15} /> Profili düzenle
        </Link>
      ) : (
        <FollowButton profileId={profileId} username={username} onChange={(d) => setFollowers((f) => Math.max(0, f + d))} className="self-start sm:self-auto" />
      )}
    </div>
  );
}
