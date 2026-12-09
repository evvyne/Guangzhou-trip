-- 在 Supabase → SQL Editor 贴上这整段，按 Run

create table if not exists public.votes (
  id bigint generated always as identity primary key,
  meal_id text not null,
  option text not null,
  voter text not null,
  created_at timestamptz not null default now(),
  unique (meal_id, voter)
);

grant select, insert, update on public.votes to anon;

alter table public.votes enable row level security;

create policy "anyone can read votes"   on public.votes for select to anon using (true);
create policy "anyone can add a vote"   on public.votes for insert to anon with check (char_length(voter) between 1 and 20);
create policy "anyone can change a vote" on public.votes for update to anon using (true) with check (char_length(voter) between 1 and 20);

-- 让票数即时更新 live updates
alter publication supabase_realtime add table public.votes;

-- 想清掉所有票重新开始：  delete from public.votes;
-- 想删掉某个人的票：      delete from public.votes where voter = '名字';
