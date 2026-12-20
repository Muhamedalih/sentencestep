-- Phase 1 of the words plan (reports/words-road-next-2026-12-21/duolingo-closest-plan.md): every
-- answer a learner gives about a word, kept so review (FSRS) and word difficulty (Rasch) can later be
-- measured from our own learners instead of assumed.
--
--   word_attempts   one row per answer: who, which word (a core id like "core-3-12" or a topic word id),
--                   the kind of question, right or not, how long it took, where it was asked, when.
--
-- Written in batches at the end of a round by a server action (src/lib/core-1000/attempts.ts) for a
-- signed-in learner with the permission wordsOneRoad; learners may insert and read only their own rows.
-- Admins read everything through is_admin().
--
-- Additive and idempotent: nothing that exists is changed.

begin;

create table if not exists word_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  word_id text not null check (char_length(word_id) between 1 and 120),
  kind text not null check (kind in ('meaning', 'listen', 'type', 'letters', 'match', 'placement', 'check', 'other')),
  ok boolean not null,
  ms integer check (ms is null or ms between 0 and 600000),
  source text not null check (source in ('round', 'exam', 'placement', 'stage-check', 'jump', 'station', 'review')),
  created_at timestamptz not null default now()
);

create index if not exists word_attempts_user_time_idx on word_attempts (user_id, created_at desc);
create index if not exists word_attempts_word_idx on word_attempts (word_id);

alter table word_attempts enable row level security;

drop policy if exists word_attempts_insert_own on word_attempts;
create policy word_attempts_insert_own on word_attempts
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists word_attempts_select_own on word_attempts;
create policy word_attempts_select_own on word_attempts
  for select to authenticated using (user_id = auth.uid() or is_admin());

commit;
