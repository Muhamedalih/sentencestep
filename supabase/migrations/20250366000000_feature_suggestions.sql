-- «Add a feature»: a learner describes a feature they wish the site had, with up to 3 pictures
-- (the phone side menu, permission profileV2). Read in Admin > Suggestions.
--
--   feature_suggestions        one row per suggestion: who sent it (email snapshotted, the account
--                              may be deleted later), the text, the stored pictures' paths, a status.
--   'feature-suggestions'      a PRIVATE Storage bucket for the pictures (WebP only, the server
--                              re-encodes every upload); admins see them through short-lived signed
--                              links, nobody else can read them.
--
-- Written only by the server (src/app/api/feature-suggestions/route.ts) with the service-role key,
-- after it has checked the learner is signed in, so the table has no learner policy at all and the
-- bucket no Storage policies. Admins read and update rows through is_admin().
--
-- Additive and idempotent: nothing that exists is changed.

begin;

create table if not exists feature_suggestions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  user_email text not null,
  message text not null check (char_length(message) between 1 and 2000),
  image_paths text[] not null default '{}' check (coalesce(array_length(image_paths, 1), 0) <= 3),
  locale text,
  status text not null default 'new' check (status in ('new', 'read', 'planned', 'done', 'dismissed')),
  created_at timestamptz not null default now()
);

create index if not exists feature_suggestions_created_at_idx
  on feature_suggestions (created_at desc);

alter table feature_suggestions enable row level security;

drop policy if exists "Admins manage feature suggestions" on feature_suggestions;
create policy "Admins manage feature suggestions" on feature_suggestions
  for all using (is_admin()) with check (is_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('feature-suggestions', 'feature-suggestions', false, 3145728, array['image/webp'])
on conflict (id) do nothing;

commit;
