-- Learning project policy: public CRUD without authentication.
-- Replace these policies with owner-scoped policies before using real personal data.
create extension if not exists pgcrypto;

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) > 0),
  content text not null check (char_length(trim(content)) > 0),
  author text not null default '',
  category text not null default '아이디어',
  color text not null default 'peach',
  favorite boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.items enable row level security;
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.items to anon, authenticated;

drop policy if exists "Anyone can read items" on public.items;
drop policy if exists "Anyone can create items" on public.items;
drop policy if exists "Anyone can update items" on public.items;
drop policy if exists "Anyone can delete items" on public.items;

create policy "Anyone can read items" on public.items for select to anon, authenticated using (true);
create policy "Anyone can create items" on public.items for insert to anon, authenticated with check (true);
create policy "Anyone can update items" on public.items for update to anon, authenticated using (true) with check (true);
create policy "Anyone can delete items" on public.items for delete to anon, authenticated using (true);
