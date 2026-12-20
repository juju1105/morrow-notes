-- Owner-scoped CRUD for authenticated users.
create extension if not exists pgcrypto;

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(trim(title)) > 0),
  content text not null check (char_length(trim(content)) > 0),
  author text not null default '',
  category text not null default '아이디어',
  color text not null default 'peach',
  favorite boolean not null default false,
  created_at timestamptz not null default now(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade
);

alter table public.items add column if not exists user_id uuid references auth.users(id) on delete cascade;
alter table public.items alter column user_id set default auth.uid();
-- Preserve existing rows only when the project has one unambiguous account.
do $$
declare account_total integer;
begin
  if exists (select 1 from public.items where user_id is null) then
    select count(*) into account_total from auth.users;
    if account_total <> 1 then
      raise exception 'Cannot safely assign existing records: expected exactly one account, found %', account_total;
    end if;
    update public.items set user_id = (select id from auth.users limit 1) where user_id is null;
  end if;
end $$;
alter table public.items alter column user_id set not null;
alter table public.items enable row level security;
grant usage on schema public to authenticated;
revoke all on public.items from anon;
grant select, insert, update, delete on public.items to authenticated;

drop policy if exists "Anyone can read items" on public.items;
drop policy if exists "Anyone can create items" on public.items;
drop policy if exists "Anyone can update items" on public.items;
drop policy if exists "Anyone can delete items" on public.items;
drop policy if exists "Users read own items" on public.items;
drop policy if exists "Users create own items" on public.items;
drop policy if exists "Users update own items" on public.items;
drop policy if exists "Users delete own items" on public.items;

create policy "Users read own items" on public.items for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users create own items" on public.items for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users update own items" on public.items for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users delete own items" on public.items for delete to authenticated using ((select auth.uid()) = user_id);
