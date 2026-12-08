-- ════════════════════════════════════════════════════════════════════════════
--  KUTLU BİLGE — veritabanı şeması, güvenlik (RLS), tetikleyiciler ve fonksiyonlar
--  Supabase → SQL Editor'de, boş bir projede bir kez çalıştırın.
--  Ardından supabase/seed.sql dosyasını çalıştırarak örnek içerikleri yükleyin.
-- ════════════════════════════════════════════════════════════════════════════

create extension if not exists unaccent with schema extensions;
create extension if not exists pg_trgm with schema extensions;

-- ─────────────────────────────── Tipler ───────────────────────────────
do $$ begin
  create type public.user_role as enum ('admin', 'editor', 'yazar', 'uye');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.article_status as enum ('draft', 'review', 'scheduled', 'published', 'archived');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.content_status as enum ('visible', 'hidden');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.post_kind as enum ('dusunce', 'kesif', 'soru', 'baglanti');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.notification_kind as enum
    ('follow', 'article_like', 'article_comment', 'comment_reply', 'post_like', 'post_comment', 'system');
exception when duplicate_object then null; end $$;

-- Arama için Türkçe karakter duyarsız normalleştirme: lower(unaccent(x))
create or replace function public.kb_normalize(input text)
returns text
language sql
immutable
parallel safe
set search_path = ''
as $$
  select lower(extensions.unaccent('extensions.unaccent'::regdictionary, coalesce(input, '')))
$$;

create or replace function public.kb_reserved_usernames()
returns text[]
language sql
immutable
set search_path = ''
as $$
  select array['admin', 'yonetim', 'yonetici', 'kutlubilge', 'kutlu_bilge', 'editor', 'destek', 'api', 'root',
               'sistem', 'moderator', 'panel', 'giris', 'kayit', 'uye', 'yazar', 'null', 'undefined']
$$;

-- ─────────────────────────────── Tablolar ───────────────────────────────

-- Profiller: auth.users ile aynı kimliği taşır. Yayın kurulu gibi giriş yapamayan
-- sistem profillerine izin vermek için auth.users'a yabancı anahtar yerine
-- ekleme/silme tetikleyicileri kullanılır.
create table if not exists public.profiles (
  id uuid primary key,
  username text not null unique,
  full_name text not null,
  bio text,
  avatar_url text,
  cover_url text,
  website text,
  interests text[] not null default '{}',
  role public.user_role not null default 'uye',
  is_banned boolean not null default false,
  is_system boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_username_format check (username ~ '^[a-z0-9_]{3,24}$'),
  constraint profiles_full_name_len check (char_length(full_name) between 2 and 80),
  constraint profiles_bio_len check (bio is null or char_length(bio) <= 300),
  constraint profiles_website_format check (website is null or (website ~* '^https?://' and char_length(website) <= 200)),
  constraint profiles_interests_len check (cardinality(interests) <= 12)
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  numeral text,
  description text,
  long_description text,
  subtopics text[] not null default '{}',
  cover_image text,
  sort_order int not null default 0,
  show_in_nav boolean not null default false,
  created_at timestamptz not null default now(),
  constraint categories_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 60),
  constraint categories_slug_reserved check (slug <> all (array[
    'kesfet', 'topluluk', 'giris', 'kayit', 'panel', 'yonetim', 'uye', 'etiket', 'api', 'auth', 'bulten',
    'rastgele', 'hakkinda', 'yayin-ilkeleri', 'kullanim-kosullari', 'gizlilik', 'iletisim', 'sifremi-unuttum',
    'sifre-yenile', 'ara', 'yazar', 'fonts', 'art', 'brand', 'figures', 'sitemap.xml', 'robots.txt'])),
  constraint categories_name_len check (char_length(name) between 2 and 60)
);

create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  created_at timestamptz not null default now(),
  constraint tags_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 60),
  constraint tags_name_len check (char_length(name) between 1 and 60)
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  content text not null default '',
  footnotes jsonb not null default '[]'::jsonb,
  bibliography jsonb not null default '[]'::jsonb,
  cover_image text,
  cover_alt text,
  cover_caption text,
  category_id uuid not null references public.categories (id) on delete restrict,
  author_id uuid references public.profiles (id) on delete set null,
  status public.article_status not null default 'draft',
  published_at timestamptz,
  reading_minutes int not null default 1,
  is_editors_pick boolean not null default false,
  is_headline boolean not null default false,
  is_sample boolean not null default false,
  seo_title text,
  seo_description text,
  canonical_url text,
  og_image text,
  view_count bigint not null default 0,
  like_count int not null default 0,
  comment_count int not null default 0,
  bookmark_count int not null default 0,
  search_text text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint articles_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 120),
  constraint articles_title_len check (char_length(title) between 3 and 200),
  constraint articles_excerpt_len check (char_length(excerpt) <= 500),
  constraint articles_footnotes_array check (jsonb_typeof(footnotes) = 'array'),
  constraint articles_bibliography_array check (jsonb_typeof(bibliography) = 'array'),
  constraint articles_seo_title_len check (seo_title is null or char_length(seo_title) <= 120),
  constraint articles_seo_description_len check (seo_description is null or char_length(seo_description) <= 320)
);

create index if not exists articles_public_idx on public.articles (status, published_at desc);
create index if not exists articles_category_idx on public.articles (category_id, published_at desc);
create index if not exists articles_author_idx on public.articles (author_id);
create index if not exists articles_views_idx on public.articles (view_count desc);
create index if not exists articles_search_trgm_idx on public.articles using gin (search_text extensions.gin_trgm_ops);
-- Aynı anda yalnızca bir manşet olabilir
create unique index if not exists articles_single_headline on public.articles ((is_headline)) where is_headline;

create table if not exists public.article_tags (
  article_id uuid not null references public.articles (id) on delete cascade,
  tag_id uuid not null references public.tags (id) on delete cascade,
  primary key (article_id, tag_id)
);
create index if not exists article_tags_tag_idx on public.article_tags (tag_id);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles (id) on delete cascade,
  author_id uuid not null references public.profiles (id) on delete cascade,
  parent_id uuid references public.comments (id) on delete cascade,
  body text not null,
  status public.content_status not null default 'visible',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint comments_body_len check (char_length(btrim(body)) between 2 and 2000)
);
create index if not exists comments_article_idx on public.comments (article_id, created_at);
create index if not exists comments_author_idx on public.comments (author_id);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles (id) on delete cascade,
  kind public.post_kind not null default 'dusunce',
  body text not null,
  image_url text,
  image_alt text,
  link_url text,
  article_id uuid references public.articles (id) on delete set null,
  status public.content_status not null default 'visible',
  like_count int not null default 0,
  comment_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint posts_body_len check (char_length(btrim(body)) between 2 and 1000),
  constraint posts_image_url check (image_url is null or image_url ~ '^https?://[^/]+/storage/v1/object/public/media/'),
  constraint posts_image_alt_len check (image_alt is null or char_length(image_alt) <= 200),
  constraint posts_link_url check (link_url is null or (link_url ~* '^https?://' and char_length(link_url) <= 500))
);
create index if not exists posts_created_idx on public.posts (created_at desc);
create index if not exists posts_author_idx on public.posts (author_id, created_at desc);

create table if not exists public.post_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  author_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  status public.content_status not null default 'visible',
  created_at timestamptz not null default now(),
  constraint post_comments_body_len check (char_length(btrim(body)) between 1 and 1000)
);
create index if not exists post_comments_post_idx on public.post_comments (post_id, created_at);

create table if not exists public.likes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  article_id uuid references public.articles (id) on delete cascade,
  post_id uuid references public.posts (id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint likes_one_target check (num_nonnulls(article_id, post_id) = 1)
);
create unique index if not exists likes_user_article_uq on public.likes (user_id, article_id) where article_id is not null;
create unique index if not exists likes_user_post_uq on public.likes (user_id, post_id) where post_id is not null;
create index if not exists likes_article_idx on public.likes (article_id);
create index if not exists likes_post_idx on public.likes (post_id);

create table if not exists public.bookmarks (
  user_id uuid not null references public.profiles (id) on delete cascade,
  article_id uuid not null references public.articles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, article_id)
);

create table if not exists public.follows (
  follower_id uuid not null references public.profiles (id) on delete cascade,
  following_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id),
  constraint follows_no_self check (follower_id <> following_id)
);
create index if not exists follows_following_idx on public.follows (following_id);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_id uuid not null references public.profiles (id) on delete cascade,
  actor_id uuid references public.profiles (id) on delete cascade,
  kind public.notification_kind not null,
  article_id uuid references public.articles (id) on delete cascade,
  post_id uuid references public.posts (id) on delete cascade,
  comment_id uuid,
  message text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists notifications_recipient_idx on public.notifications (recipient_id, is_read, created_at desc);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  user_id uuid references public.profiles (id) on delete set null,
  status text not null default 'active',
  token uuid not null unique default gen_random_uuid(),
  source text,
  created_at timestamptz not null default now(),
  unsubscribed_at timestamptz,
  constraint newsletter_email_format check (
    email = lower(email) and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' and char_length(email) <= 254),
  constraint newsletter_status check (status in ('active', 'unsubscribed'))
);

create table if not exists public.reading_history (
  user_id uuid not null references public.profiles (id) on delete cascade,
  article_id uuid not null references public.articles (id) on delete cascade,
  progress smallint not null default 0,
  read_count int not null default 1,
  first_read_at timestamptz not null default now(),
  last_read_at timestamptz not null default now(),
  primary key (user_id, article_id),
  constraint reading_history_progress check (progress between 0 and 100)
);
create index if not exists reading_history_user_idx on public.reading_history (user_id, last_read_at desc);

-- İletişim formu mesajları (yalnızca RPC ile eklenir, editörler okur)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  body text not null,
  user_id uuid references public.profiles (id) on delete set null,
  is_read boolean not null default false,
  created_at timestamptz not null default now(),
  constraint contact_name_len check (char_length(name) between 2 and 80),
  constraint contact_email_format check (
    email = lower(email) and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' and char_length(email) <= 254),
  constraint contact_subject_len check (char_length(subject) between 2 and 120),
  constraint contact_body_len check (char_length(body) between 10 and 4000)
);
create index if not exists contact_messages_created_idx on public.contact_messages (created_at desc);

-- ─────────────────────────────── Yetki yardımcıları ───────────────────────────────
-- SECURITY DEFINER: RLS özyinelemesine girmeden çağıranın rolünü okur.

create or replace function public.current_user_role()
returns public.user_role
language sql
stable
security definer
set search_path = ''
as $$
  select role from public.profiles where id = auth.uid() and not is_banned
$$;

create or replace function public.is_active_member()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and not is_banned)
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.current_user_role() in ('admin', 'editor', 'yazar'), false)
$$;

create or replace function public.is_editor()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.current_user_role() in ('admin', 'editor'), false)
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.current_user_role() = 'admin', false)
$$;

-- ─────────────────────────────── Kullanıcı yaşam döngüsü ───────────────────────────────

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_username text;
  v_full_name text;
begin
  v_full_name := left(coalesce(nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1)), 80);
  if char_length(v_full_name) < 2 then
    v_full_name := 'Kutlu Bilge okuru';
  end if;

  v_username := regexp_replace(lower(coalesce(new.raw_user_meta_data ->> 'username', '')), '[^a-z0-9_]', '', 'g');
  if char_length(v_username) < 3 then
    v_username := 'okur_' || substr(replace(new.id::text, '-', ''), 1, 8);
  end if;
  v_username := left(v_username, 24);
  if v_username = any (public.kb_reserved_usernames())
     or exists (select 1 from public.profiles where username = v_username) then
    v_username := left(v_username, 19) || '_' || substr(md5(random()::text), 1, 4);
  end if;

  insert into public.profiles (id, username, full_name) values (new.id, v_username, v_full_name);

  -- Daha önce bültene aynı e-postayla abone olunduysa hesapla eşleştir
  update public.newsletter_subscribers set user_id = new.id where email = lower(new.email) and user_id is null;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.handle_deleted_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from public.profiles where id = old.id;
  return old;
end;
$$;

drop trigger if exists on_auth_user_deleted on auth.users;
create trigger on_auth_user_deleted
  after delete on auth.users
  for each row execute function public.handle_deleted_user();

-- ─────────────────────────────── Koruma tetikleyicileri ───────────────────────────────
-- API üzerinden gelen isteklerde (rol: authenticated/anon) korunan sütunlar
-- değiştirilemez. Sayaçları güncelleyen SECURITY DEFINER fonksiyonlar tablo
-- sahibi olarak çalıştığından bu kısıtlamalardan etkilenmez.

create or replace function public.profiles_guard()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user in ('authenticated', 'anon') then
    if not public.is_admin() then
      new.role := old.role;
      new.is_banned := old.is_banned;
    elsif new.id = auth.uid() and (new.role is distinct from old.role or new.is_banned) then
      raise exception 'Kendi rolünüzü değiştiremez ya da kendinizi engelleyemezsiniz.' using errcode = '42501';
    end if;
    new.is_system := old.is_system;
    if new.username is distinct from old.username and new.username = any (public.kb_reserved_usernames()) then
      raise exception 'Bu kullanıcı adı kullanılamaz.' using errcode = '23514';
    end if;
  end if;
  new.id := old.id;
  new.created_at := old.created_at;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists profiles_guard on public.profiles;
create trigger profiles_guard before update on public.profiles
  for each row execute function public.profiles_guard();

create or replace function public.articles_guard()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_role public.user_role;
begin
  if current_user in ('authenticated', 'anon') then
    v_role := public.current_user_role();
    if v_role is null or v_role = 'uye' then
      raise exception 'Bu işlem için yetkiniz yok.' using errcode = '42501';
    end if;

    if v_role = 'yazar' then
      if tg_op = 'INSERT' then
        new.author_id := auth.uid();
        new.is_editors_pick := false;
        new.is_headline := false;
      else
        new.author_id := old.author_id;
        new.is_editors_pick := old.is_editors_pick;
        new.is_headline := old.is_headline;
      end if;
      if new.status not in ('draft', 'review') then
        raise exception 'Yazarlar makaleyi doğrudan yayımlayamaz; incelemeye gönderebilir.' using errcode = '42501';
      end if;
    end if;

    if tg_op = 'INSERT' then
      new.view_count := 0;
      new.like_count := 0;
      new.comment_count := 0;
      new.bookmark_count := 0;
    else
      new.view_count := old.view_count;
      new.like_count := old.like_count;
      new.comment_count := old.comment_count;
      new.bookmark_count := old.bookmark_count;
      new.created_at := old.created_at;
    end if;
    new.updated_at := now();
  end if;

  -- Yayın tarihi ve zamanlama tutarlılığı
  if new.status in ('published', 'scheduled') and new.published_at is null then
    new.published_at := now();
  end if;
  if new.status = 'published' and new.published_at > now() + interval '1 minute' then
    new.status := 'scheduled';
  elsif new.status = 'scheduled' and new.published_at <= now() then
    new.status := 'published';
  end if;
  return new;
end;
$$;

drop trigger if exists articles_guard on public.articles;
create trigger articles_guard before insert or update on public.articles
  for each row execute function public.articles_guard();

-- Arama metni ve okuma süresi yalnızca başlık/özet/içerik değiştiğinde hesaplanır
create or replace function public.articles_derive_text()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_plain text;
  v_words int;
begin
  v_plain := btrim(regexp_replace(regexp_replace(new.content, '<[^>]+>', ' ', 'g'), '&[a-z#0-9]+;', ' ', 'g'));
  v_words := coalesce(array_length(regexp_split_to_array(nullif(v_plain, ''), '\s+'), 1), 0);
  new.reading_minutes := greatest(1, round(v_words / 200.0)::int);
  new.search_text := public.kb_normalize(new.title || ' ' || new.excerpt || ' ' || v_plain);
  return new;
end;
$$;

drop trigger if exists articles_derive_text on public.articles;
create trigger articles_derive_text before insert or update of title, excerpt, content on public.articles
  for each row execute function public.articles_derive_text();

create or replace function public.comments_guard()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user in ('authenticated', 'anon') then
    if tg_op = 'INSERT' then
      new.status := 'visible';
      -- Basit hız sınırı: dakikada en fazla 8 yorum
      if (select count(*) from public.comments c
          where c.author_id = auth.uid() and c.created_at > now() - interval '1 minute') >= 8 then
        raise exception 'Çok kısa sürede çok fazla yorum gönderdiniz. Lütfen biraz bekleyin.' using errcode = 'KB429';
      end if;
      if new.parent_id is not null and not exists (
        select 1 from public.comments c
        where c.id = new.parent_id and c.article_id = new.article_id and c.parent_id is null
      ) then
        raise exception 'Yanıtlanan yorum bulunamadı.' using errcode = '23503';
      end if;
    else
      if not public.is_editor() then
        new.status := old.status;
      end if;
      if old.author_id is distinct from auth.uid() then
        new.body := old.body;
      end if;
      new.article_id := old.article_id;
      new.author_id := old.author_id;
      new.parent_id := old.parent_id;
      new.created_at := old.created_at;
      if new.body is distinct from old.body then
        new.updated_at := now();
      end if;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists comments_guard on public.comments;
create trigger comments_guard before insert or update on public.comments
  for each row execute function public.comments_guard();

create or replace function public.posts_guard()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user in ('authenticated', 'anon') then
    if tg_op = 'INSERT' then
      -- Basit hız sınırı: dakikada en fazla 4, günde en fazla 60 paylaşım
      if (select count(*) from public.posts p
          where p.author_id = auth.uid() and p.created_at > now() - interval '1 minute') >= 4
         or (select count(*) from public.posts p
          where p.author_id = auth.uid() and p.created_at > now() - interval '1 day') >= 60 then
        raise exception 'Çok kısa sürede çok fazla paylaşım yaptınız. Lütfen biraz bekleyin.' using errcode = 'KB429';
      end if;
      new.status := 'visible';
      new.like_count := 0;
      new.comment_count := 0;
    else
      if not public.is_editor() then
        new.status := old.status;
      end if;
      if old.author_id is distinct from auth.uid() then
        new.body := old.body;
        new.image_url := old.image_url;
        new.image_alt := old.image_alt;
        new.link_url := old.link_url;
        new.article_id := old.article_id;
        new.kind := old.kind;
      end if;
      new.author_id := old.author_id;
      new.like_count := old.like_count;
      new.comment_count := old.comment_count;
      new.created_at := old.created_at;
      new.updated_at := now();
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists posts_guard on public.posts;
create trigger posts_guard before insert or update on public.posts
  for each row execute function public.posts_guard();

create or replace function public.post_comments_guard()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user in ('authenticated', 'anon') then
    if tg_op = 'INSERT' then
      if (select count(*) from public.post_comments c
          where c.author_id = auth.uid() and c.created_at > now() - interval '1 minute') >= 10 then
        raise exception 'Çok kısa sürede çok fazla yorum gönderdiniz. Lütfen biraz bekleyin.' using errcode = 'KB429';
      end if;
      new.status := 'visible';
    else
      if not public.is_editor() then
        new.status := old.status;
      end if;
      if old.author_id is distinct from auth.uid() then
        new.body := old.body;
      end if;
      new.post_id := old.post_id;
      new.author_id := old.author_id;
      new.created_at := old.created_at;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists post_comments_guard on public.post_comments;
create trigger post_comments_guard before insert or update on public.post_comments
  for each row execute function public.post_comments_guard();

create or replace function public.notifications_guard()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user in ('authenticated', 'anon') then
    new.recipient_id := old.recipient_id;
    new.actor_id := old.actor_id;
    new.kind := old.kind;
    new.article_id := old.article_id;
    new.post_id := old.post_id;
    new.comment_id := old.comment_id;
    new.message := old.message;
    new.created_at := old.created_at;
  end if;
  return new;
end;
$$;

drop trigger if exists notifications_guard on public.notifications;
create trigger notifications_guard before update on public.notifications
  for each row execute function public.notifications_guard();

-- ─────────────────────────────── Sayaçlar ve bildirimler ───────────────────────────────

create or replace function public.kb_notify(
  p_recipient uuid, p_actor uuid, p_kind public.notification_kind,
  p_article uuid default null, p_post uuid default null, p_comment uuid default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_recipient is null or p_recipient = p_actor then
    return;
  end if;
  -- Aynı etkileşim için 24 saat içinde tekrar bildirim üretme (beğen/geri al döngüsüne karşı)
  if p_kind in ('article_like', 'post_like', 'follow') and exists (
    select 1 from public.notifications n
    where n.recipient_id = p_recipient and n.actor_id = p_actor and n.kind = p_kind
      and n.article_id is not distinct from p_article and n.post_id is not distinct from p_post
      and n.created_at > now() - interval '24 hours'
  ) then
    return;
  end if;
  insert into public.notifications (recipient_id, actor_id, kind, article_id, post_id, comment_id)
  values (p_recipient, p_actor, p_kind, p_article, p_post, p_comment);
end;
$$;

create or replace function public.on_like_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_owner uuid;
begin
  if tg_op = 'INSERT' then
    if new.article_id is not null then
      update public.articles set like_count = like_count + 1 where id = new.article_id returning author_id into v_owner;
      perform public.kb_notify(v_owner, new.user_id, 'article_like', new.article_id, null, null);
    else
      update public.posts set like_count = like_count + 1 where id = new.post_id returning author_id into v_owner;
      perform public.kb_notify(v_owner, new.user_id, 'post_like', null, new.post_id, null);
    end if;
    return new;
  end if;
  if old.article_id is not null then
    update public.articles set like_count = greatest(like_count - 1, 0) where id = old.article_id;
  else
    update public.posts set like_count = greatest(like_count - 1, 0) where id = old.post_id;
  end if;
  return old;
end;
$$;

drop trigger if exists on_like_change on public.likes;
create trigger on_like_change after insert or delete on public.likes
  for each row execute function public.on_like_change();

create or replace function public.on_bookmark_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    update public.articles set bookmark_count = bookmark_count + 1 where id = new.article_id;
    return new;
  end if;
  update public.articles set bookmark_count = greatest(bookmark_count - 1, 0) where id = old.article_id;
  return old;
end;
$$;

drop trigger if exists on_bookmark_change on public.bookmarks;
create trigger on_bookmark_change after insert or delete on public.bookmarks
  for each row execute function public.on_bookmark_change();

create or replace function public.on_comment_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_owner uuid;
  v_parent_author uuid;
begin
  if tg_op = 'INSERT' then
    if new.status = 'visible' then
      update public.articles set comment_count = comment_count + 1 where id = new.article_id returning author_id into v_owner;
    else
      select author_id into v_owner from public.articles where id = new.article_id;
    end if;
    perform public.kb_notify(v_owner, new.author_id, 'article_comment', new.article_id, null, new.id);
    if new.parent_id is not null then
      select author_id into v_parent_author from public.comments where id = new.parent_id;
      if v_parent_author is distinct from v_owner then
        perform public.kb_notify(v_parent_author, new.author_id, 'comment_reply', new.article_id, null, new.id);
      end if;
    end if;
    return new;
  elsif tg_op = 'UPDATE' then
    if old.status is distinct from new.status then
      update public.articles
        set comment_count = greatest(comment_count + case when new.status = 'visible' then 1 else -1 end, 0)
        where id = new.article_id;
    end if;
    return new;
  end if;
  if old.status = 'visible' then
    update public.articles set comment_count = greatest(comment_count - 1, 0) where id = old.article_id;
  end if;
  return old;
end;
$$;

drop trigger if exists on_comment_change on public.comments;
create trigger on_comment_change after insert or update of status or delete on public.comments
  for each row execute function public.on_comment_change();

create or replace function public.on_post_comment_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_owner uuid;
begin
  if tg_op = 'INSERT' then
    update public.posts set comment_count = comment_count + 1 where id = new.post_id returning author_id into v_owner;
    perform public.kb_notify(v_owner, new.author_id, 'post_comment', null, new.post_id, new.id);
    return new;
  elsif tg_op = 'UPDATE' then
    if old.status is distinct from new.status then
      update public.posts
        set comment_count = greatest(comment_count + case when new.status = 'visible' then 1 else -1 end, 0)
        where id = new.post_id;
    end if;
    return new;
  end if;
  if old.status = 'visible' then
    update public.posts set comment_count = greatest(comment_count - 1, 0) where id = old.post_id;
  end if;
  return old;
end;
$$;

drop trigger if exists on_post_comment_change on public.post_comments;
create trigger on_post_comment_change after insert or update of status or delete on public.post_comments
  for each row execute function public.on_post_comment_change();

create or replace function public.on_follow_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.kb_notify(new.following_id, new.follower_id, 'follow', null, null, null);
  return new;
end;
$$;

drop trigger if exists on_follow_insert on public.follows;
create trigger on_follow_insert after insert on public.follows
  for each row execute function public.on_follow_insert();

-- ─────────────────────────────── RPC fonksiyonları ───────────────────────────────

create or replace function public.is_username_available(p_username text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select p_username ~ '^[a-z0-9_]{3,24}$'
     and p_username <> all (public.kb_reserved_usernames())
     and not exists (select 1 from public.profiles where username = p_username)
$$;

-- Kullanıcı adıyla girişte e-postayı çözer. YALNIZCA service_role çağırabilir.
create or replace function public.get_login_email(p_identifier text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select u.email::text
  from auth.users u
  join public.profiles p on p.id = u.id
  where p.username = lower(btrim(p_identifier))
  limit 1
$$;

create or replace function public.increment_article_view(p_article_id uuid)
returns void
language sql
volatile
security definer
set search_path = ''
as $$
  update public.articles set view_count = view_count + 1
  where id = p_article_id and status in ('published', 'scheduled') and published_at <= now();
$$;

create or replace function public.subscribe_newsletter(p_email text, p_source text default 'site')
returns text
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
  v_row public.newsletter_subscribers;
begin
  if v_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' or char_length(v_email) > 254 then
    raise exception 'Geçersiz e-posta adresi.' using errcode = '22023';
  end if;
  select * into v_row from public.newsletter_subscribers where email = v_email;
  if found then
    if v_row.status = 'active' then
      return 'already';
    end if;
    update public.newsletter_subscribers
      set status = 'active', unsubscribed_at = null, user_id = coalesce(user_id, auth.uid())
      where id = v_row.id;
    return 'resubscribed';
  end if;
  insert into public.newsletter_subscribers (email, user_id, source)
  values (v_email, auth.uid(), left(coalesce(nullif(btrim(p_source), ''), 'site'), 40));
  return 'subscribed';
end;
$$;

create or replace function public.unsubscribe_newsletter(p_token uuid)
returns boolean
language plpgsql
volatile
security definer
set search_path = ''
as $$
begin
  update public.newsletter_subscribers
    set status = 'unsubscribed', unsubscribed_at = now()
    where token = p_token and status = 'active';
  return found;
end;
$$;

-- Oturum açmış kullanıcının kendi e-postasıyla bülten tercihi
create or replace function public.my_newsletter_status()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((
    select status from public.newsletter_subscribers
    where user_id = auth.uid() or email = lower(coalesce(auth.jwt() ->> 'email', ''))
    order by (status = 'active') desc
    limit 1
  ), 'none')
$$;

create or replace function public.set_my_newsletter(p_active boolean)
returns text
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_email text := lower(coalesce(auth.jwt() ->> 'email', ''));
begin
  if auth.uid() is null or v_email = '' then
    raise exception 'Oturum bulunamadı.' using errcode = '42501';
  end if;
  if p_active then
    return public.subscribe_newsletter(v_email, 'panel');
  end if;
  update public.newsletter_subscribers
    set status = 'unsubscribed', unsubscribed_at = now()
    where (user_id = auth.uid() or email = v_email) and status = 'active';
  return 'unsubscribed';
end;
$$;

create or replace function public.set_headline(p_article_id uuid)
returns void
language plpgsql
volatile
security definer
set search_path = ''
as $$
begin
  if not public.is_editor() then
    raise exception 'Bu işlem için yetkiniz yok.' using errcode = '42501';
  end if;
  update public.articles set is_headline = false
    where is_headline and id is distinct from p_article_id;
  if p_article_id is not null then
    update public.articles set is_headline = true where id = p_article_id;
  end if;
end;
$$;

create or replace function public.search_site(p_query text, p_limit int default 6)
returns jsonb
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  v_words text[];
  v_lim int := least(greatest(coalesce(p_limit, 6), 1), 20);
begin
  select coalesce(array_agg(w), '{}') into v_words
  from (
    select w from regexp_split_to_table(public.kb_normalize(p_query), '[^a-z0-9]+') as w
    where char_length(w) >= 2
    limit 6
  ) s;

  if cardinality(v_words) = 0 then
    return jsonb_build_object('articles', '[]'::jsonb, 'people', '[]'::jsonb, 'categories', '[]'::jsonb);
  end if;

  return jsonb_build_object(
    'articles', coalesce((
      select jsonb_agg(to_jsonb(x)) from (
        select a.id, a.slug, a.title, a.excerpt, a.reading_minutes,
               jsonb_build_object('slug', c.slug, 'name', c.name, 'numeral', c.numeral) as category
        from public.articles a
        join public.categories c on c.id = a.category_id
        where a.status in ('published', 'scheduled') and a.published_at <= now()
          and not exists (select 1 from unnest(v_words) w where position(w in a.search_text) = 0)
        order by (position(v_words[1] in public.kb_normalize(a.title)) > 0) desc, a.view_count desc, a.published_at desc
        limit v_lim
      ) x), '[]'::jsonb),
    'people', coalesce((
      select jsonb_agg(to_jsonb(x)) from (
        select p.id, p.username, p.full_name, p.avatar_url, p.role, p.bio
        from public.profiles p
        where not p.is_banned
          and not exists (
            select 1 from unnest(v_words) w
            where position(w in public.kb_normalize(p.full_name || ' ' || p.username)) = 0)
        order by (p.role <> 'uye') desc, p.created_at
        limit v_lim
      ) x), '[]'::jsonb),
    'categories', coalesce((
      select jsonb_agg(to_jsonb(x)) from (
        select c.slug, c.name, c.numeral
        from public.categories c
        where not exists (
          select 1 from unnest(v_words) w
          where position(w in public.kb_normalize(c.name || ' ' || coalesce(c.description, '') || ' ' || array_to_string(c.subtopics, ' '))) = 0)
        order by c.sort_order
        limit v_lim
      ) x), '[]'::jsonb)
  );
end;
$$;

-- Topluluk "Öne çıkanlar": etkileşim / zaman ağırlıklı puan
create or replace function public.discover_posts(p_limit int default 20, p_offset int default 0)
returns setof public.posts
language sql
stable
security invoker
set search_path = ''
as $$
  select p.*
  from public.posts p
  where p.status = 'visible'
  order by
    ((p.like_count * 2 + p.comment_count * 3 + 1)::double precision
      / power(extract(epoch from (now() - p.created_at)) / 3600.0 + 2, 1.4)) desc,
    p.created_at desc
  limit least(greatest(coalesce(p_limit, 20), 1), 50)
  offset greatest(coalesce(p_offset, 0), 0)
$$;

-- Kişiselleştirilmiş öneriler: okuma geçmişi, beğeniler ve ilgi alanları
create or replace function public.recommended_articles(p_limit int default 6)
returns setof public.articles
language sql
stable
security invoker
set search_path = ''
as $$
  with prefs as (
    select a.category_id, count(*)::double precision * 2 as w
      from public.reading_history h
      join public.articles a on a.id = h.article_id
      where h.user_id = auth.uid()
      group by a.category_id
    union all
    select c.id, 3::double precision
      from public.profiles p
      cross join lateral unnest(p.interests) as i(slug)
      join public.categories c on c.slug = i.slug
      where p.id = auth.uid()
    union all
    select a.category_id, 1.5::double precision
      from public.likes l
      join public.articles a on a.id = l.article_id
      where l.user_id = auth.uid()
  ),
  weights as (
    select category_id, sum(w) as w from prefs group by category_id
  )
  select a.*
  from public.articles a
  left join weights wt on wt.category_id = a.category_id
  where a.status in ('published', 'scheduled') and a.published_at <= now()
    and not exists (
      select 1 from public.reading_history h
      where h.user_id = auth.uid() and h.article_id = a.id and h.progress >= 60)
  order by coalesce(wt.w, 0) desc, a.is_editors_pick desc, a.like_count desc, a.published_at desc
  limit least(greatest(coalesce(p_limit, 6), 1), 24)
$$;

create or replace function public.random_article()
returns table (slug text, category_slug text)
language sql
volatile
security invoker
set search_path = ''
as $$
  select a.slug, c.slug
  from public.articles a
  join public.categories c on c.id = a.category_id
  where a.status in ('published', 'scheduled') and a.published_at <= now()
  order by random()
  limit 1
$$;

create or replace function public.profile_stats(p_profile_id uuid)
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $$
  select jsonb_build_object(
    'followers', (select count(*) from public.follows where following_id = p_profile_id),
    'following', (select count(*) from public.follows where follower_id = p_profile_id),
    'posts', (select count(*) from public.posts where author_id = p_profile_id and status = 'visible'),
    'articles', (select count(*) from public.articles
                 where author_id = p_profile_id and status in ('published', 'scheduled') and published_at <= now())
  )
$$;

create or replace function public.site_stats()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_editor() then
    raise exception 'Bu işlem için yetkiniz yok.' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'articles_published', (select count(*) from public.articles where status in ('published', 'scheduled') and published_at <= now()),
    'articles_scheduled', (select count(*) from public.articles where status in ('published', 'scheduled') and published_at > now()),
    'articles_draft', (select count(*) from public.articles where status = 'draft'),
    'articles_review', (select count(*) from public.articles where status = 'review'),
    'users_total', (select count(*) from public.profiles where not is_system),
    'users_30d', (select count(*) from public.profiles where not is_system and created_at > now() - interval '30 days'),
    'views_total', (select coalesce(sum(view_count), 0) from public.articles),
    'likes_total', (select count(*) from public.likes),
    'comments_total', (select count(*) from public.comments),
    'posts_total', (select count(*) from public.posts),
    'subscribers_active', (select count(*) from public.newsletter_subscribers where status = 'active'),
    'messages_unread', (select count(*) from public.contact_messages where not is_read),
    'top_articles', coalesce((
      select jsonb_agg(to_jsonb(x)) from (
        select a.id, a.title, a.slug, c.slug as category_slug, a.view_count, a.like_count, a.comment_count
        from public.articles a join public.categories c on c.id = a.category_id
        where a.status in ('published', 'scheduled') and a.published_at <= now()
        order by a.view_count desc, a.like_count desc
        limit 8
      ) x), '[]'::jsonb),
    'views_by_category', coalesce((
      select jsonb_agg(to_jsonb(x) order by x.views desc) from (
        select c.name, c.slug, coalesce(sum(a.view_count), 0)::bigint as views, count(a.id)::int as articles
        from public.categories c
        left join public.articles a on a.category_id = c.id and a.status in ('published', 'scheduled')
        group by c.id
      ) x), '[]'::jsonb),
    'signups_by_day', coalesce((
      select jsonb_agg(to_jsonb(x) order by x.day) from (
        select (date_trunc('day', created_at))::date as day, count(*)::int as n
        from public.profiles
        where not is_system and created_at > now() - interval '30 days'
        group by 1
      ) x), '[]'::jsonb)
  );
end;
$$;

-- İletişim formu: ziyaretçiler doğrudan tabloya yazamaz; kayıt bu fonksiyonla, hız sınırıyla yapılır.
create or replace function public.submit_contact_message(p_name text, p_email text, p_subject text, p_body text)
returns void
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(coalesce(p_email, '')));
begin
  if (select count(*) from public.contact_messages
      where email = v_email and created_at > now() - interval '1 hour') >= 3
     or (select count(*) from public.contact_messages
      where created_at > now() - interval '1 minute') >= 20 then
    raise exception 'Çok fazla mesaj gönderildi. Lütfen bir süre sonra tekrar deneyin.' using errcode = 'KB429';
  end if;
  insert into public.contact_messages (name, email, subject, body, user_id)
  values (btrim(p_name), v_email, btrim(p_subject), btrim(p_body), auth.uid());
end;
$$;

-- Fonksiyon yetkileri
revoke execute on function public.get_login_email(text) from public, anon, authenticated;
grant execute on function public.get_login_email(text) to service_role;
revoke execute on function public.kb_notify(uuid, uuid, public.notification_kind, uuid, uuid, uuid) from public, anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.handle_deleted_user() from public, anon, authenticated;
grant execute on function public.is_username_available(text) to anon, authenticated;
grant execute on function public.increment_article_view(uuid) to anon, authenticated;
grant execute on function public.subscribe_newsletter(text, text) to anon, authenticated;
grant execute on function public.unsubscribe_newsletter(uuid) to anon, authenticated;
grant execute on function public.search_site(text, int) to anon, authenticated;
grant execute on function public.discover_posts(int, int) to anon, authenticated;
grant execute on function public.random_article() to anon, authenticated;
grant execute on function public.profile_stats(uuid) to anon, authenticated;
grant execute on function public.submit_contact_message(text, text, text, text) to anon, authenticated;
revoke execute on function public.my_newsletter_status() from anon;
revoke execute on function public.set_my_newsletter(boolean) from anon;
revoke execute on function public.recommended_articles(int) from anon;
revoke execute on function public.set_headline(uuid) from anon;
revoke execute on function public.site_stats() from anon;
grant execute on function public.my_newsletter_status() to authenticated;
grant execute on function public.set_my_newsletter(boolean) to authenticated;
grant execute on function public.recommended_articles(int) to authenticated;
grant execute on function public.set_headline(uuid) to authenticated;
grant execute on function public.site_stats() to authenticated;

-- ─────────────────────────────── Row Level Security ───────────────────────────────

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.tags enable row level security;
alter table public.articles enable row level security;
alter table public.article_tags enable row level security;
alter table public.comments enable row level security;
alter table public.posts enable row level security;
alter table public.post_comments enable row level security;
alter table public.likes enable row level security;
alter table public.bookmarks enable row level security;
alter table public.follows enable row level security;
alter table public.notifications enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.reading_history enable row level security;
alter table public.contact_messages enable row level security;

-- Profiller: herkes görebilir; yalnızca sahibi (veya yönetici) güncelleyebilir.
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select using (true);
drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update
  using (id = (select auth.uid()) or (select public.is_admin()))
  with check (id = (select auth.uid()) or (select public.is_admin()));

-- Kategoriler ve etiketler
drop policy if exists categories_select on public.categories;
create policy categories_select on public.categories for select using (true);
drop policy if exists categories_insert on public.categories;
create policy categories_insert on public.categories for insert with check ((select public.is_editor()));
drop policy if exists categories_update on public.categories;
create policy categories_update on public.categories for update
  using ((select public.is_editor())) with check ((select public.is_editor()));
drop policy if exists categories_delete on public.categories;
create policy categories_delete on public.categories for delete using ((select public.is_admin()));

drop policy if exists tags_select on public.tags;
create policy tags_select on public.tags for select using (true);
drop policy if exists tags_insert on public.tags;
create policy tags_insert on public.tags for insert with check ((select public.is_staff()));
drop policy if exists tags_update on public.tags;
create policy tags_update on public.tags for update
  using ((select public.is_editor())) with check ((select public.is_editor()));
drop policy if exists tags_delete on public.tags;
create policy tags_delete on public.tags for delete using ((select public.is_editor()));

-- Makaleler: yayımlananlar herkese açık; taslaklar yalnızca yazarına ve editörlere.
drop policy if exists articles_select on public.articles;
create policy articles_select on public.articles for select using (
  (status in ('published', 'scheduled') and published_at <= now())
  or (select public.is_editor())
  or (author_id = (select auth.uid()) and (select public.is_staff()))
);
drop policy if exists articles_insert on public.articles;
create policy articles_insert on public.articles for insert with check (
  (select public.is_editor())
  or ((select public.is_staff()) and author_id = (select auth.uid()) and status in ('draft', 'review'))
);
drop policy if exists articles_update on public.articles;
create policy articles_update on public.articles for update
  using ((select public.is_editor())
         or ((select public.is_staff()) and author_id = (select auth.uid()) and status in ('draft', 'review')))
  with check ((select public.is_editor())
         or ((select public.is_staff()) and author_id = (select auth.uid()) and status in ('draft', 'review')));
drop policy if exists articles_delete on public.articles;
create policy articles_delete on public.articles for delete using (
  (select public.is_editor())
  or ((select public.is_staff()) and author_id = (select auth.uid()) and status in ('draft', 'review'))
);

drop policy if exists article_tags_select on public.article_tags;
create policy article_tags_select on public.article_tags for select
  using (exists (select 1 from public.articles a where a.id = article_id));
drop policy if exists article_tags_insert on public.article_tags;
create policy article_tags_insert on public.article_tags for insert with check (
  exists (select 1 from public.articles a where a.id = article_id
          and ((select public.is_editor())
               or (a.author_id = (select auth.uid()) and a.status in ('draft', 'review') and (select public.is_staff()))))
);
drop policy if exists article_tags_delete on public.article_tags;
create policy article_tags_delete on public.article_tags for delete using (
  exists (select 1 from public.articles a where a.id = article_id
          and ((select public.is_editor())
               or (a.author_id = (select auth.uid()) and a.status in ('draft', 'review') and (select public.is_staff()))))
);

-- Yorumlar
drop policy if exists comments_select on public.comments;
create policy comments_select on public.comments for select using (
  status = 'visible' or author_id = (select auth.uid()) or (select public.is_editor())
);
drop policy if exists comments_insert on public.comments;
create policy comments_insert on public.comments for insert with check (
  author_id = (select auth.uid())
  and (select public.is_active_member())
  and exists (select 1 from public.articles a
              where a.id = article_id and a.status in ('published', 'scheduled') and a.published_at <= now())
);
drop policy if exists comments_update on public.comments;
create policy comments_update on public.comments for update
  using (author_id = (select auth.uid()) or (select public.is_editor()))
  with check (author_id = (select auth.uid()) or (select public.is_editor()));
drop policy if exists comments_delete on public.comments;
create policy comments_delete on public.comments for delete
  using (author_id = (select auth.uid()) or (select public.is_editor()));

-- Paylaşımlar ve paylaşım yorumları
drop policy if exists posts_select on public.posts;
create policy posts_select on public.posts for select using (
  status = 'visible' or author_id = (select auth.uid()) or (select public.is_editor())
);
drop policy if exists posts_insert on public.posts;
create policy posts_insert on public.posts for insert with check (
  author_id = (select auth.uid()) and (select public.is_active_member())
);
drop policy if exists posts_update on public.posts;
create policy posts_update on public.posts for update
  using (author_id = (select auth.uid()) or (select public.is_editor()))
  with check (author_id = (select auth.uid()) or (select public.is_editor()));
drop policy if exists posts_delete on public.posts;
create policy posts_delete on public.posts for delete
  using (author_id = (select auth.uid()) or (select public.is_editor()));

drop policy if exists post_comments_select on public.post_comments;
create policy post_comments_select on public.post_comments for select using (
  status = 'visible' or author_id = (select auth.uid()) or (select public.is_editor())
);
drop policy if exists post_comments_insert on public.post_comments;
create policy post_comments_insert on public.post_comments for insert with check (
  author_id = (select auth.uid())
  and (select public.is_active_member())
  and exists (select 1 from public.posts p where p.id = post_id and p.status = 'visible')
);
drop policy if exists post_comments_update on public.post_comments;
create policy post_comments_update on public.post_comments for update
  using (author_id = (select auth.uid()) or (select public.is_editor()))
  with check (author_id = (select auth.uid()) or (select public.is_editor()));
drop policy if exists post_comments_delete on public.post_comments;
create policy post_comments_delete on public.post_comments for delete
  using (author_id = (select auth.uid()) or (select public.is_editor()));

-- Beğeniler (herkese açık sayım; yalnızca kişinin kendisi ekler/siler)
drop policy if exists likes_select on public.likes;
create policy likes_select on public.likes for select using (true);
drop policy if exists likes_insert on public.likes;
create policy likes_insert on public.likes for insert with check (
  user_id = (select auth.uid())
  and (select public.is_active_member())
  and (article_id is null or exists (select 1 from public.articles a where a.id = article_id
                                     and a.status in ('published', 'scheduled') and a.published_at <= now()))
  and (post_id is null or exists (select 1 from public.posts p where p.id = post_id and p.status = 'visible'))
);
drop policy if exists likes_delete on public.likes;
create policy likes_delete on public.likes for delete using (user_id = (select auth.uid()));

-- Kaydedilenler: tamamen kişiye özel
drop policy if exists bookmarks_select on public.bookmarks;
create policy bookmarks_select on public.bookmarks for select using (user_id = (select auth.uid()));
drop policy if exists bookmarks_insert on public.bookmarks;
create policy bookmarks_insert on public.bookmarks for insert with check (
  user_id = (select auth.uid())
  and exists (select 1 from public.articles a where a.id = article_id
              and a.status in ('published', 'scheduled') and a.published_at <= now())
);
drop policy if exists bookmarks_delete on public.bookmarks;
create policy bookmarks_delete on public.bookmarks for delete using (user_id = (select auth.uid()));

-- Takip
drop policy if exists follows_select on public.follows;
create policy follows_select on public.follows for select using (true);
drop policy if exists follows_insert on public.follows;
create policy follows_insert on public.follows for insert with check (
  follower_id = (select auth.uid()) and (select public.is_active_member())
);
drop policy if exists follows_delete on public.follows;
create policy follows_delete on public.follows for delete using (follower_id = (select auth.uid()));

-- Bildirimler: yalnızca alıcı görür ve okundu işaretler; ekleme yalnızca tetikleyicilerle.
drop policy if exists notifications_select on public.notifications;
create policy notifications_select on public.notifications for select using (recipient_id = (select auth.uid()));
drop policy if exists notifications_update on public.notifications;
create policy notifications_update on public.notifications for update
  using (recipient_id = (select auth.uid())) with check (recipient_id = (select auth.uid()));
drop policy if exists notifications_delete on public.notifications;
create policy notifications_delete on public.notifications for delete using (recipient_id = (select auth.uid()));

-- Bülten aboneleri: editörler listeyi görür; kayıt/çıkış yalnızca RPC fonksiyonlarıyla.
drop policy if exists newsletter_select on public.newsletter_subscribers;
create policy newsletter_select on public.newsletter_subscribers for select using (
  (select public.is_editor()) or user_id = (select auth.uid())
);
drop policy if exists newsletter_delete on public.newsletter_subscribers;
create policy newsletter_delete on public.newsletter_subscribers for delete using ((select public.is_admin()));

-- Okuma geçmişi: kişiye özel
drop policy if exists reading_history_select on public.reading_history;
create policy reading_history_select on public.reading_history for select using (user_id = (select auth.uid()));
drop policy if exists reading_history_insert on public.reading_history;
create policy reading_history_insert on public.reading_history for insert with check (
  user_id = (select auth.uid())
  and exists (select 1 from public.articles a where a.id = article_id
              and a.status in ('published', 'scheduled') and a.published_at <= now())
);
drop policy if exists reading_history_update on public.reading_history;
create policy reading_history_update on public.reading_history for update
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
drop policy if exists reading_history_delete on public.reading_history;
create policy reading_history_delete on public.reading_history for delete using (user_id = (select auth.uid()));

-- İletişim mesajları: yalnızca editörler ve yöneticiler okur/işaretler; silme yöneticiye özel.
drop policy if exists contact_select on public.contact_messages;
create policy contact_select on public.contact_messages for select using ((select public.is_editor()));
drop policy if exists contact_update on public.contact_messages;
create policy contact_update on public.contact_messages for update
  using ((select public.is_editor())) with check ((select public.is_editor()));
drop policy if exists contact_delete on public.contact_messages;
create policy contact_delete on public.contact_messages for delete using ((select public.is_admin()));

-- ─────────────────────────────── Depolama (Storage) ───────────────────────────────
-- Tek bir herkese açık "media" kovası. Yol düzeni: <klasör>/<kullanıcı-id>/<dosya>
--   avatars/, covers/, posts/  → her üye kendi klasörüne
--   articles/                  → yalnızca yazar, editör ve yöneticiler

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists media_select_own on storage.objects;
create policy media_select_own on storage.objects for select to authenticated using (
  bucket_id = 'media' and (owner_id = (select auth.uid())::text or (select public.is_editor()))
);
drop policy if exists media_insert_own on storage.objects;
create policy media_insert_own on storage.objects for insert to authenticated with check (
  bucket_id = 'media'
  and (storage.foldername(name))[2] = (select auth.uid())::text
  and (
    (storage.foldername(name))[1] in ('avatars', 'covers', 'posts')
    or ((storage.foldername(name))[1] = 'articles' and (select public.is_staff()))
  )
);
drop policy if exists media_update_own on storage.objects;
create policy media_update_own on storage.objects for update to authenticated
  using (bucket_id = 'media' and owner_id = (select auth.uid())::text)
  with check (bucket_id = 'media' and owner_id = (select auth.uid())::text);
drop policy if exists media_delete_own on storage.objects;
create policy media_delete_own on storage.objects for delete to authenticated using (
  bucket_id = 'media' and (owner_id = (select auth.uid())::text or (select public.is_editor()))
);

-- ─────────────────────────────── Gerçek zamanlı bildirimler ───────────────────────────────
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    alter publication supabase_realtime add table public.notifications;
  end if;
exception when duplicate_object then null;
end $$;
