-- HEA-8 — Supabase Auth: profiles + user-scoped cart / wishlist / recently viewed
-- Run after 001_mobile_magic_schema.sql

-- Profiles (1:1 with auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text,
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    nullif(trim(coalesce(new.raw_user_meta_data->>'full_name', '')), ''),
    nullif(trim(coalesce(new.raw_user_meta_data->>'avatar_url', '')), '')
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = coalesce(excluded.full_name, public.profiles.full_name),
    avatar_url = coalesce(excluded.avatar_url, public.profiles.avatar_url);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Cart / wishlist: optional user_id; session_id nullable when user_id set
alter table public.cart_items drop constraint if exists cart_items_session_id_product_id_key;
alter table public.cart_items alter column session_id drop not null;
alter table public.cart_items add column if not exists user_id uuid references auth.users (id) on delete cascade;

alter table public.cart_items drop constraint if exists cart_items_session_or_user;
alter table public.cart_items
  add constraint cart_items_session_or_user check (session_id is not null or user_id is not null);

create unique index if not exists cart_items_user_product_uidx
  on public.cart_items (user_id, product_id) where user_id is not null;

create unique index if not exists cart_items_session_product_uidx
  on public.cart_items (session_id, product_id) where user_id is null;

alter table public.wishlist_items drop constraint if exists wishlist_items_session_id_product_id_key;
alter table public.wishlist_items alter column session_id drop not null;
alter table public.wishlist_items add column if not exists user_id uuid references auth.users (id) on delete cascade;

alter table public.wishlist_items drop constraint if exists wishlist_items_session_or_user;
alter table public.wishlist_items
  add constraint wishlist_items_session_or_user check (session_id is not null or user_id is not null);

create unique index if not exists wishlist_items_user_product_uidx
  on public.wishlist_items (user_id, product_id) where user_id is not null;

create unique index if not exists wishlist_items_session_product_uidx
  on public.wishlist_items (session_id, product_id) where user_id is null;

alter table public.recently_viewed alter column session_id drop not null;
alter table public.recently_viewed add column if not exists user_id uuid references auth.users (id) on delete cascade;

alter table public.recently_viewed drop constraint if exists recently_viewed_session_or_user;
alter table public.recently_viewed
  add constraint recently_viewed_session_or_user check (session_id is not null or user_id is not null);
