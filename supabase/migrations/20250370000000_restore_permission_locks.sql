-- Puts back the permission limits that earlier migrations set and that a database restore dropped
-- (the target had Supabase's default privileges, which grant everything in `public` to anon and
-- authenticated on creation, and a dump does not carry the matching REVOKE). Run it again after any
-- restore. It only removes or re-adds privileges: no table, row or function is changed. Idempotent.
begin;
set local lock_timeout = '5s';

-- profiles: a learner may change only these columns of their own row (never `role`).
revoke insert, update, delete on public.profiles from authenticated;
grant update (
  display_name, preferred_language, timezone, avatar_id, daily_goal, starting_level, country, updated_at
) on public.profiles to authenticated;

-- Functions only the server (service_role) may call.
revoke all on function public.fulfill_payment_order(text, text, integer, text, timestamptz, text) from public, anon, authenticated;
revoke all on function public.link_binance_transaction(uuid, uuid, text, text) from public, anon, authenticated;
revoke all on function public.link_egypt_wallet_message(uuid, uuid, text, text) from public, anon, authenticated;
revoke all on function public.reserve_email_slot(date, text, integer) from public, anon, authenticated;
revoke all on function public.release_email_slot(date, text) from public, anon, authenticated;
revoke all on function public.handle_new_user() from public, anon, authenticated;
grant execute on function public.fulfill_payment_order(text, text, integer, text, timestamptz, text) to service_role;
grant execute on function public.link_binance_transaction(uuid, uuid, text, text) to service_role;
grant execute on function public.link_egypt_wallet_message(uuid, uuid, text, text) to service_role;
grant execute on function public.reserve_email_slot(date, text, integer) to service_role;
grant execute on function public.release_email_slot(date, text) to service_role;
grant execute on function public.handle_new_user() to service_role;

-- Payment tables: server only.
revoke all on
  public.payment_orders,
  public.binance_pay_settings, public.binance_pay_intents, public.binance_pay_transactions,
  public.binance_relay_state, public.binance_pay_visits,
  public.egypt_wallet_settings, public.egypt_wallet_intents, public.egypt_wallet_messages,
  public.egypt_wallet_unreadable, public.egypt_wallet_state, public.egypt_wallet_activity,
  public.egypt_wallet_balance_alerts
from anon, authenticated;

-- voice_audio_cache: everything except the text, the voice direction and the last error.
revoke select on public.voice_audio_cache from anon, authenticated;
grant select (
  id, voice_id, text_hash, generation_version, audio_url, status, provider, model, duration_ms,
  attempts, created_at, updated_at
) on public.voice_audio_cache to anon, authenticated;

-- Refuse to commit unless the result is exactly what was meant.
do $$
declare
  r text; t text; f text;
begin
  foreach r in array array['anon', 'authenticated'] loop
    foreach f in array array[
      'fulfill_payment_order(text,text,integer,text,timestamptz,text)',
      'link_binance_transaction(uuid,uuid,text,text)', 'link_egypt_wallet_message(uuid,uuid,text,text)',
      'reserve_email_slot(date,text,integer)', 'release_email_slot(date,text)', 'handle_new_user()'
    ] loop
      if has_function_privilege(r, 'public.' || f, 'execute') then raise exception '% can still call %', r, f; end if;
      if not has_function_privilege('service_role', 'public.' || f, 'execute') then raise exception 'service_role lost %', f; end if;
    end loop;
    foreach t in array array[
      'payment_orders', 'binance_pay_settings', 'binance_pay_intents', 'binance_pay_transactions',
      'binance_relay_state', 'binance_pay_visits', 'egypt_wallet_settings', 'egypt_wallet_intents',
      'egypt_wallet_messages', 'egypt_wallet_unreadable', 'egypt_wallet_state', 'egypt_wallet_activity',
      'egypt_wallet_balance_alerts'
    ] loop
      if has_table_privilege(r, 'public.' || t, 'select,insert,update,delete') then raise exception '% still reaches %', r, t; end if;
      if not has_table_privilege('service_role', 'public.' || t, 'select') then raise exception 'service_role lost %', t; end if;
    end loop;
  end loop;
  if has_column_privilege('authenticated', 'public.profiles', 'role', 'update') then raise exception 'role is still writable'; end if;
  if has_table_privilege('authenticated', 'public.profiles', 'insert,delete') then raise exception 'profiles insert/delete still open'; end if;
  foreach f in array array['display_name', 'preferred_language', 'timezone', 'avatar_id', 'daily_goal', 'starting_level', 'country', 'updated_at'] loop
    if not has_column_privilege('authenticated', 'public.profiles', f, 'update') then raise exception 'learners lost %', f; end if;
  end loop;
  if not has_table_privilege('authenticated', 'public.profiles', 'select') then raise exception 'learners cannot read their profile'; end if;
  if not has_table_privilege('service_role', 'public.profiles', 'update') then raise exception 'service_role lost profiles'; end if;
end $$;
commit;
