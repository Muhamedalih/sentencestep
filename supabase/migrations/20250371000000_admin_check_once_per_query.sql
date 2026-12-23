-- Admin > Ratings took seconds to change tab or filter, and quick clicks piled up on each other.
--
-- The policy on app_ratings (20250331000000_app_ratings.sql) calls is_admin() bare, so Postgres asked
-- "is this an admin?" again for EVERY row instead of once per query. The page counts the table about
-- twenty times per click; with 6,000 ratings each count took 100-270 ms (up to 963 ms) where the count
-- itself needs about 4 ms. 20250309000000_optimize_rls_auth_initplan.sql fixed this for every policy
-- that existed then; this table was added later with the bare call.
--
-- WHO may read or write WHICH row does not change: (select is_admin()) gives the same answer as
-- is_admin() within one statement. No table, row or grant is touched. Idempotent.
-- Undo: the same statement with is_admin() instead of (select is_admin()).
begin;
set local lock_timeout = '5s';

alter policy "Admins manage app ratings" on public.app_ratings
  using ((select is_admin())) with check ((select is_admin()));

commit;
