-- «تقدّمي» (permission progressPage): how long a learner practised each day, and how many days a week they
-- want to practise.
--
--   study_days     one row per learner and local calendar day: seconds spent typing, answering or
--                  listening on a practice page. Counted by the browser (src/lib/progress-page/study-clock.ts)
--                  from the day this ships; nothing is guessed for the days before.
--   weekly_goals   the days-a-week goal and the first day of the week it starts from. The goal of a week is
--                  the latest row that starts by the end of that week, so a goal for next week can wait.
--
-- A learner reads and writes only their own rows (row security). The site writes through the two functions
-- below, which add up and bound what a browser sends. They are security invoker on purpose: the daily
-- permission check (deploy/backup/sentencestep-db-locks.sql) reports every security definer function that
-- learners can call. Until this is applied the page simply shows no minutes and the usual goal.
--
-- Additive and idempotent: nothing that exists is changed.

begin;

create table if not exists study_days (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  seconds integer not null default 0 check (seconds between 0 and 86400),
  updated_at timestamptz not null default now(),
  primary key (user_id, day)
);

create table if not exists weekly_goals (
  user_id uuid not null references auth.users (id) on delete cascade,
  week date not null,
  days smallint not null check (days in (3, 4, 5, 7)),
  updated_at timestamptz not null default now(),
  primary key (user_id, week)
);

alter table study_days enable row level security;
alter table weekly_goals enable row level security;

-- Default privileges grant everything on a new table: keep what the functions need, and only for a
-- signed-in learner.
revoke all on study_days, weekly_goals from anon, authenticated;
grant select, insert, update on study_days to authenticated;
grant select, insert, update, delete on weekly_goals to authenticated;

drop policy if exists study_days_own on study_days;
create policy study_days_own on study_days
  for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists weekly_goals_own on weekly_goals;
create policy weekly_goals_own on weekly_goals
  for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Adds seconds to a day. One call carries ten minutes at most, and the day is today somewhere on earth.
create or replace function public.add_study_seconds(p_day date, p_seconds integer)
returns void
language plpgsql
security invoker
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'add_study_seconds requires a signed-in learner';
  end if;
  if p_seconds is null or p_seconds < 1 or p_day is null
     or abs(p_day - (now() at time zone 'utc')::date) > 1 then
    return;
  end if;
  insert into study_days (user_id, day, seconds)
  values (auth.uid(), p_day, least(p_seconds, 600))
  on conflict (user_id, day) do update set
    seconds = least(study_days.seconds + excluded.seconds, 86400),
    updated_at = now();
end;
$$;

-- Sets the goal from a week on. A goal that was waiting for a later week is replaced by it.
create or replace function public.set_weekly_goal(p_week date, p_days smallint)
returns void
language plpgsql
security invoker
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'set_weekly_goal requires a signed-in learner';
  end if;
  if p_week is null or abs(p_week - (now() at time zone 'utc')::date) > 8 then
    raise exception 'set_weekly_goal: the week is too far away';
  end if;
  delete from weekly_goals where user_id = auth.uid() and week > p_week;
  insert into weekly_goals (user_id, week, days)
  values (auth.uid(), p_week, p_days)
  on conflict (user_id, week) do update set days = excluded.days, updated_at = now();
end;
$$;

revoke all on function public.add_study_seconds(date, integer) from public, anon;
revoke all on function public.set_weekly_goal(date, smallint) from public, anon;
grant execute on function public.add_study_seconds(date, integer) to authenticated;
grant execute on function public.set_weekly_goal(date, smallint) to authenticated;

commit;
