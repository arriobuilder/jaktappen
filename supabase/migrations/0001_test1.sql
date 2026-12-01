-- Test1: anonyma svar och händelser från de tio testjägarna.
-- Kör en gång i Supabase → SQL Editor. Säker att köra igen.
--
-- Säkerhet: appen använder den publika nyckeln (rollen anon). Den får BARA lägga till rader.
-- Ingen kan läsa, ändra eller ta bort via appen. Svaren läses i Supabase-panelen.
-- Inga personuppgifter: anonymt id som skapas i telefonen, inga namn, ingen e-post, ingen position.

create table if not exists public.test1_feedback (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  anonymous_id text not null check (char_length(anonymous_id) between 8 and 64),
  would_use text not null check (would_use in ('ja', 'kanske', 'nej')),
  why text check (char_length(why) <= 1000),
  more_of text[] check (cardinality(more_of) <= 12),
  missing text check (char_length(missing) <= 1000),
  experience text check (experience in ('ny', 'nagra-ar', 'van')),
  app_version text check (char_length(app_version) <= 32)
);

create table if not exists public.test1_idea_votes (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  anonymous_id text not null check (char_length(anonymous_id) between 8 and 64),
  area text not null check (area in ('prepare', 'lookup', 'team', 'pass')),
  vote text not null check (vote in ('ja', 'kanske', 'nej'))
);

create table if not exists public.test1_events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  anonymous_id text check (char_length(anonymous_id) <= 64),
  name text not null check (char_length(name) <= 64),
  props jsonb not null default '{}'::jsonb check (pg_column_size(props) <= 4000),
  at timestamptz
);

alter table public.test1_feedback enable row level security;
alter table public.test1_idea_votes enable row level security;
alter table public.test1_events enable row level security;

-- Bara insert för anon. Inga select-, update- eller delete-regler finns, alltså nekas de.
drop policy if exists "anon kan lägga till feedback" on public.test1_feedback;
create policy "anon kan lägga till feedback" on public.test1_feedback
  for insert to anon with check (true);

drop policy if exists "anon kan lägga till röster" on public.test1_idea_votes;
create policy "anon kan lägga till röster" on public.test1_idea_votes
  for insert to anon with check (true);

drop policy if exists "anon kan lägga till händelser" on public.test1_events;
create policy "anon kan lägga till händelser" on public.test1_events
  for insert to anon with check (true);

revoke select, update, delete on public.test1_feedback, public.test1_idea_votes, public.test1_events from anon, authenticated;
grant insert on public.test1_feedback, public.test1_idea_votes, public.test1_events to anon;

-- Sammanställning för oss (läses i panelen, inte av appen).
create or replace view public.test1_summary with (security_invoker = true) as
select
  (select count(distinct anonymous_id) from public.test1_events) as testare,
  (select count(*) from public.test1_feedback where would_use = 'ja') as skulle_anvanda_ja,
  (select count(*) from public.test1_feedback where would_use = 'kanske') as skulle_anvanda_kanske,
  (select count(*) from public.test1_feedback where would_use = 'nej') as skulle_anvanda_nej;
revoke all on public.test1_summary from anon, authenticated;
