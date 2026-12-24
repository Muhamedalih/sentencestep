import { supabaseServerFetchWithTimeout } from "@/lib/supabase/server-fetch-with-timeout";

const MATCHES_LIMIT = 50;

export type FindUserByEmailResult =
  { status: "found"; id: string; email: string } | { status: "not_found" } | { status: "error" };

/**
 * Resolves an auth.users row from an email. auth.users is never exposed
 * through PostgREST, so this asks the service-role admin API for the accounts
 * whose email contains the text (its `filter` parameter, which supabase-js's
 * listUsers does not offer) and keeps the exact, case-insensitive match. It
 * used to page through every account and stopped after 10,000, so past that
 * size the older accounts were reported as not existing. The caller must
 * already have passed requireAdmin(). Shared by the role-grant, Give Premium
 * and send-email actions so all find users the same way. Server-only: it uses
 * the service-role key.
 */
export async function findUserByEmail(email: string): Promise<FindUserByEmailResult> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail) return { status: "not_found" };
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return { status: "error" };

  try {
    const query = new URLSearchParams({
      page: "1",
      per_page: String(MATCHES_LIMIT),
      filter: normalizedEmail,
    });
    const response = await supabaseServerFetchWithTimeout(`${url}/auth/v1/admin/users?${query}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: "no-store",
    });
    if (!response.ok) return { status: "error" };
    const { users = [] } = (await response.json()) as { users?: { id: string; email?: string }[] };
    const match = users.find((user) => user.email?.toLowerCase() === normalizedEmail);
    return match
      ? { status: "found", id: match.id, email: match.email ?? normalizedEmail }
      : { status: "not_found" };
  } catch (error) {
    console.error("[users-lookup] search failed", error);
    return { status: "error" };
  }
}
