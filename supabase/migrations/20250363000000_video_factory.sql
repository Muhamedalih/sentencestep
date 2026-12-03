-- The video factory (Admin > Video factory): an Admin pastes a YouTube link, the owner's PC prepares the
-- lesson (the voice separated from the music, the words written by Whisper and every word timed by a
-- forced aligner), and the finished lesson is kept here instead of in a file in the code.
--
-- video_factory: one row per video. status walks queued -> working -> ready (an Admin checks it) ->
-- published; failed keeps the worker's error. lesson is a whole VideoLesson (src/lib/video-dictation/
-- types.ts), word_starts / word_ends { sentenceId: [seconds per word] }, review { sentenceId: [reasons] }.
-- audience: who sees a published lesson: 'admins' (those the "videoFactory" permission is open to) or
-- 'everyone'. Read by the server with the service role (factory-store.ts) and written by the PC worker
-- with the service role; an Admin's session may read and write it too. Nothing here is public.
--
-- video_factory_worker: one row per PC worker, its last sign of life (the admin page shows "connected").
--
-- Safe to run before or after the code: with no table the site lists only the lessons in its files.
begin;

create table if not exists video_factory (
  id uuid primary key default gen_random_uuid(),
  youtube_id text not null check (youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  level text not null default 'B1' check (level in ('A1', 'A2', 'B1', 'B2')),
  clip_from numeric check (clip_from is null or clip_from >= 0),
  clip_to numeric check (clip_to is null or clip_to > 0),
  status text not null default 'queued'
    check (status in ('queued', 'working', 'ready', 'published', 'failed')),
  step text,
  error text,
  lesson jsonb check (lesson is null or jsonb_typeof(lesson) = 'object'),
  word_starts jsonb check (word_starts is null or jsonb_typeof(word_starts) = 'object'),
  word_ends jsonb check (word_ends is null or jsonb_typeof(word_ends) = 'object'),
  review jsonb check (review is null or jsonb_typeof(review) = 'object'),
  audience text not null default 'admins' check (audience in ('admins', 'everyone')),
  seconds numeric,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create index if not exists video_factory_status_idx on video_factory (status, created_at);

alter table video_factory enable row level security;

drop policy if exists "Admins manage the video factory" on video_factory;
create policy "Admins manage the video factory" on video_factory
  for all using ((select is_admin())) with check ((select is_admin()));

create table if not exists video_factory_worker (
  id text primary key,
  seen_at timestamptz not null default now(),
  info jsonb
);

alter table video_factory_worker enable row level security;

drop policy if exists "Admins read the video factory worker" on video_factory_worker;
create policy "Admins read the video factory worker" on video_factory_worker
  for select using ((select is_admin()));

commit;
