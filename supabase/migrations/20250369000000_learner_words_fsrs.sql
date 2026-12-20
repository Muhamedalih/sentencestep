-- Phase 2 of the words plan (permission wordsReview): each word of the learner's bank («كلماتي») also
-- carries its FSRS memory state (stability, difficulty) and the day it should come back, beside the
-- fixed 1/3/7/16/30 schedule, which stays exactly as it is (closing the permission goes back to it).
--
--   fsrs_last_on   the learner's day of the last answer FSRS has taken in
--   fsrs_misses    the row's `misses` at that moment (so a miss later the same day is still seen)
--
-- All null until the word is first read by the review. The numbers are worked out by
-- src/lib/word-bank/fsrs.ts (ts-fsrs) and written in one batch by save_learner_words_fsrs.
--
-- Additive and idempotent: no existing column, function or row value is changed.

begin;

alter table learner_words
  add column if not exists fsrs_stability double precision check (fsrs_stability > 0),
  add column if not exists fsrs_difficulty double precision check (fsrs_difficulty between 1 and 10),
  add column if not exists fsrs_due_on date,
  add column if not exists fsrs_last_on date,
  add column if not exists fsrs_reps integer,
  add column if not exists fsrs_lapses integer,
  add column if not exists fsrs_misses integer;

-- security invoker: RLS applies, and auth.uid() is the only identity trusted. An older state never
-- replaces a newer one (two tabs), and only the fsrs_ columns are written.
create or replace function public.save_learner_words_fsrs(p_rows jsonb)
returns integer
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_count integer;
begin
  if v_user is null then
    raise exception 'save_learner_words_fsrs needs a signed-in learner';
  end if;
  update learner_words lw
  set fsrs_stability = r.stability,
      fsrs_difficulty = r.difficulty,
      fsrs_due_on = r.due_on,
      fsrs_last_on = r.last_on,
      fsrs_reps = r.reps,
      fsrs_lapses = r.lapses,
      fsrs_misses = r.misses
  from jsonb_to_recordset(p_rows) as r(
    word text, stability double precision, difficulty double precision, due_on date, last_on date,
    reps integer, lapses integer, misses integer
  )
  where lw.user_id = v_user
    and lw.word = r.word
    and (lw.fsrs_last_on is null
      or (r.last_on, r.misses) >= (lw.fsrs_last_on, coalesce(lw.fsrs_misses, 0)));
  get diagnostics v_count = row_count;
  return v_count;
end;
$$;

revoke all on function public.save_learner_words_fsrs(jsonb) from public, anon;
grant execute on function public.save_learner_words_fsrs(jsonb) to authenticated;

commit;
