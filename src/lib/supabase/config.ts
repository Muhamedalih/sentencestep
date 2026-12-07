/**
 * The session cookie's name, fixed instead of derived from the Supabase URL.
 * supabase-js names it `sb-<first label of the URL host>-auth-token`, so
 * moving the API to another host (the self-hosted server) would rename it
 * and sign every learner out. This is the name the original project
 * (kseqmehbtyxcrgauksom.supabase.co) has always used.
 */
export const SUPABASE_AUTH_COOKIE_NAME = "sb-kseqmehbtyxcrgauksom-auth-token";

/**
 * Whether a real Supabase project is linked. Until both env vars are set,
 * the app runs entirely on local data — see src/lib/content.ts.
 */
export function isSupabaseConfigured(): boolean {
  return (
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
}
