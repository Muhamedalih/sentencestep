-- The move to the self-hosted server (2026-12-07 23:47 UTC) copied the public schema but not the
-- trigger that lives on auth.users, so accounts made since then have no profiles, subscriptions or
-- email_preferences row (language, role, settings and the Admin users list read them).
-- This puts the trigger back exactly as 20250102000000_handle_new_user.sql made it and gives those
-- accounts the rows it would have written. Safe to run twice; no existing row is changed.
begin;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

insert into public.profiles (id, display_name, created_at)
select u.id, u.raw_user_meta_data ->> 'display_name', u.created_at
from auth.users u
on conflict (id) do nothing;

insert into public.subscriptions (user_id, plan, status)
select u.id, 'free', 'free'
from auth.users u
where not exists (select 1 from public.subscriptions s where s.user_id = u.id);

insert into public.email_preferences (user_id)
select u.id
from auth.users u
on conflict (user_id) do nothing;

commit;
