import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PostCard } from "@/components/community/post-card";
import { PostComments } from "@/components/community/post-comments";
import { FollowButton } from "@/components/follow-button";
import { IconArrowLeft } from "@/components/icons";
import { Avatar, Breadcrumb } from "@/components/ui";
import { getSession } from "@/lib/auth";
import { getPostById, getViewerPostLikes } from "@/lib/data/posts";
import { isSupabaseConfigured } from "@/lib/env";
import { POST_KIND_LABELS, ROLE_LABELS } from "@/lib/roles";
import { buildMetadata } from "@/lib/seo";
import { createPublicClient } from "@/lib/supabase/server";
import { truncate } from "@/lib/utils";

type Params = { id: string };

async function load(id: string) {
  const session = await getSession();
  const supabase = session?.supabase ?? (isSupabaseConfigured ? createPublicClient() : null);
  const post = await getPostById(supabase, id);
  return { session, supabase, post };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { id } = await params;
  const { post } = await load(id);
  if (!post) return { title: "Paylaşım bulunamadı", robots: { index: false } };
  const who = post.author?.full_name ?? "Bir okur";
  return buildMetadata({
    title: `${who}: “${truncate(post.body.replace(/\s+/g, " "), 60)}”`,
    description: truncate(post.body.replace(/\s+/g, " "), 160),
    path: `/topluluk/${post.id}`,
    noindex: post.status !== "visible",
  });
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const { session, supabase, post } = await load(id);
  if (!post) notFound();
  const liked = await getViewerPostLikes(supabase, session?.user.id, [post.id]);
  const author = post.author;

  return (
    <div className="container-kb py-10 sm:py-14">
      <Breadcrumb items={[{ name: "Ana Sayfa", href: "/" }, { name: "Topluluk", href: "/topluluk" }, { name: POST_KIND_LABELS[post.kind] }]} />
      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Link href="/topluluk" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-3 hover:text-ink">
            <IconArrowLeft size={16} /> Topluluğa dön
          </Link>
          <div className="border-y border-ink py-6">
            <PostCard post={post} initiallyLiked={liked.has(post.id)} detail />
          </div>
          <div className="mt-12">
            {isSupabaseConfigured ? (
              <PostComments postId={post.id} />
            ) : (
              <p className="border border-dashed border-rule px-5 py-5 text-sm text-ink-3">Yanıtlar, veritabanı bağlandığında açılacak.</p>
            )}
          </div>
        </div>

        {author && (
          <aside className="lg:col-span-4">
            <div className="border-t border-ink pt-5 lg:sticky lg:top-28">
              <p className="kicker">Paylaşan</p>
              <Link href={`/uye/${author.username}`} className="mt-4 flex items-center gap-3">
                <Avatar src={author.avatar_url} name={author.full_name} size={56} />
                <span>
                  <span className="block font-serif text-xl leading-tight hover:underline">{author.full_name}</span>
                  <span className="block text-xs text-ink-3">
                    @{author.username}
                    {author.role && author.role !== "uye" && ` · ${ROLE_LABELS[author.role]}`}
                  </span>
                </span>
              </Link>
              <div className="mt-5 flex gap-2">
                <FollowButton profileId={author.id} username={author.username} />
                <Link href={`/uye/${author.username}`} className="btn btn-quiet btn-sm">
                  Profili gör
                </Link>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
