-- 🔒 家人码 / 朋友链接
-- 在 Supabase → SQL Editor 贴上这整段，按 Run（只需要跑一次）。
-- 跑完之后，下面结果栏会出现「家人码」，复制起来，用它打开网站：
--     https://你的网址/#k=家人码
--
-- 跑了之后：
--   · 有家人码的人：什么都能看、能投票、能分账、能标地方、能定餐厅
--   · 有朋友链接的人：只能看行程
--   · 什么码都没有的人：只看到锁住的画面
-- 这个文件里没有任何密码，可以放上 GitHub。

-- 1) 码的清单（网页读不到这个表，只能通过下面的检查功能）
create table if not exists public.access_codes (
  code text primary key check (char_length(code) between 6 and 40),
  role text not null check (role in ('family','friend')),
  label text not null default '' check (char_length(label) <= 30),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.access_codes enable row level security;
revoke all on public.access_codes from anon, authenticated;

-- 网页每次连线都会带着自己的码（x-trip-code）
create or replace function public.req_code() returns text
language sql stable set search_path = public as $$
  select coalesce(nullif(current_setting('request.headers', true), '')::json ->> 'x-trip-code', '')
$$;

create or replace function public.is_family() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.access_codes
                 where code = public.req_code() and role = 'family' and active)
$$;

create or replace function public.check_code(c text) returns text
language sql stable security definer set search_path = public as $$
  select role from public.access_codes where code = c and active limit 1
$$;

-- 2) 朋友链接：只有家人可以做、看、关
create or replace function public.friend_links()
returns table (code text, label text, active boolean, created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_family() then raise exception 'family only'; end if;
  return query select a.code, a.label, a.active, a.created_at
               from public.access_codes a where a.role = 'friend' order by a.created_at desc;
end $$;

create or replace function public.make_friend_link(lbl text) returns text
language plpgsql volatile security definer set search_path = public as $$
declare c text;
begin
  if not public.is_family() then raise exception 'family only'; end if;
  c := 'f-' || substr(md5(random()::text || clock_timestamp()::text), 1, 10);
  insert into public.access_codes (code, role, label) values (c, 'friend', left(coalesce(lbl, ''), 30));
  return c;
end $$;

create or replace function public.set_friend_link(c text, turn_on boolean) returns void
language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.is_family() then raise exception 'family only'; end if;
  update public.access_codes set active = turn_on where code = c and role = 'friend';
end $$;

create or replace function public.delete_friend_link(c text) returns void
language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.is_family() then raise exception 'family only'; end if;
  delete from public.access_codes where code = c and role = 'friend';
end $$;

grant execute on function public.req_code(), public.is_family(), public.check_code(text),
  public.friend_links(), public.make_friend_link(text), public.set_friend_link(text, boolean),
  public.delete_friend_link(text) to anon;

-- 3) 家里的资料表（之前跑过的话不会重复建）
create table if not exists public.votes (
  id bigint generated always as identity primary key,
  meal_id text not null, option text not null, voter text not null,
  created_at timestamptz not null default now(), unique (meal_id, voter));
create table if not exists public.trip_people (
  name text primary key check (char_length(name) between 1 and 20),
  created_at timestamptz not null default now());
create table if not exists public.expenses (
  id bigint generated always as identity primary key,
  title text not null check (char_length(title) between 1 and 60),
  amount numeric(10,2) not null check (amount > 0 and amount < 1000000),
  payer text not null, shares jsonb not null default '[]'::jsonb,
  kind text not null default 'expense' check (kind in ('expense','repay')),
  created_at timestamptz not null default now());
create table if not exists public.spots (
  id text primary key check (char_length(id) between 4 and 40),
  name text not null check (char_length(name) between 1 and 60),
  cat text not null default 'other' check (char_length(cat) between 1 and 20),
  note text not null default '' check (char_length(note) <= 120),
  lat double precision not null check (lat between -90 and 90),
  lng double precision not null check (lng between -180 and 180),
  acc real, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
-- 每一餐定了哪家
create table if not exists public.meal_decisions (
  meal_id text primary key check (char_length(meal_id) between 1 and 20),
  option text not null check (char_length(option) between 1 and 4),
  decided_at timestamptz not null default now());

grant select, insert, update on public.votes to anon;
grant select, insert, delete on public.trip_people to anon;
grant select, insert, delete on public.expenses to anon;
grant select, insert, update, delete on public.spots to anon;
grant select, insert, update, delete on public.meal_decisions to anon;

alter table public.votes enable row level security;
alter table public.trip_people enable row level security;
alter table public.expenses enable row level security;
alter table public.spots enable row level security;
alter table public.meal_decisions enable row level security;

-- 4) 把之前「谁都可以」的规则拿掉，换成「只有家人」
do $$
declare r record;
begin
  for r in select policyname, tablename from pg_policies
           where schemaname = 'public' and tablename in ('votes','trip_people','expenses','spots','meal_decisions')
  loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

create policy "family read votes"    on public.votes for select to anon using (public.is_family());
create policy "family add votes"     on public.votes for insert to anon with check (public.is_family() and char_length(voter) between 1 and 20);
create policy "family change votes"  on public.votes for update to anon using (public.is_family()) with check (public.is_family() and char_length(voter) between 1 and 20);

create policy "family read people"   on public.trip_people for select to anon using (public.is_family());
create policy "family add people"    on public.trip_people for insert to anon with check (public.is_family());
create policy "family remove people" on public.trip_people for delete to anon using (public.is_family());

create policy "family read expenses"   on public.expenses for select to anon using (public.is_family());
create policy "family add expenses"    on public.expenses for insert to anon with check (public.is_family() and jsonb_typeof(shares) = 'array' and jsonb_array_length(shares) > 0);
create policy "family remove expenses" on public.expenses for delete to anon using (public.is_family());

create policy "family read spots"   on public.spots for select to anon using (public.is_family());
create policy "family add spots"    on public.spots for insert to anon with check (public.is_family());
create policy "family edit spots"   on public.spots for update to anon using (public.is_family()) with check (public.is_family());
create policy "family remove spots" on public.spots for delete to anon using (public.is_family());

create policy "family read decisions"   on public.meal_decisions for select to anon using (public.is_family());
create policy "family add decisions"    on public.meal_decisions for insert to anon with check (public.is_family());
create policy "family edit decisions"   on public.meal_decisions for update to anon using (public.is_family()) with check (public.is_family());
create policy "family remove decisions" on public.meal_decisions for delete to anon using (public.is_family());

-- 5) 做一个家人码（已经有的话不会再做），然后显示出来
insert into public.access_codes (code, role, label)
select 'fam-' || substr(md5(random()::text || clock_timestamp()::text), 1, 12), 'family', '家人'
where not exists (select 1 from public.access_codes where role = 'family');

select code as "家人码 Family code（复制这个）" from public.access_codes where role = 'family' and active;

-- ── 之后可能会用到 ──
-- 家人码不小心外流，换一个新的（换了之后要把新链接再发进家人群）：
--   update public.access_codes set code = 'fam-' || substr(md5(random()::text), 1, 12) where role = 'family';
--   select code from public.access_codes where role = 'family';
-- 关掉所有朋友链接：
--   update public.access_codes set active = false where role = 'friend';
