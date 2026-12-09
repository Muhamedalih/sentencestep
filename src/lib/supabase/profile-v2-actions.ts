"use server";

import { revalidatePath } from "next/cache";

import { fallbackDictionary, getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";
import { MAX_BIO_LENGTH, angleBracketsError, hasAngleBrackets } from "@/lib/supabase/display-name";
import { createClient } from "@/lib/supabase/server";

export interface ProfileEditResult {
  ok: boolean;
  error?: string;
}

/**
 * The phone Profile page's Edit sheet (permission profileV2): the name and the short bio, both kept
 * on the account itself (user metadata, where the name already lives), so no table changes. The
 * session is refreshed afterwards so the sign-in token, which the pages read the name and bio from,
 * carries the new values at once instead of after its next hourly refresh.
 */
export async function saveProfileEditAction(input: {
  displayName: string;
  bio: string;
}): Promise<ProfileEditResult> {
  const locale = await getLocale();
  const t = locale ? getDictionary(locale) : fallbackDictionary;

  const displayName = String(input.displayName ?? "").trim();
  const bio = String(input.bio ?? "")
    .replace(/\s+/g, " ")
    .trim();

  if (displayName.length === 0 || displayName.length > 50) {
    return { ok: false, error: t.settings.displayNameInvalid };
  }
  if (bio.length > MAX_BIO_LENGTH) return { ok: false, error: t.settings.displayNameInvalid };
  if (hasAngleBrackets(displayName) || hasAngleBrackets(bio)) {
    return { ok: false, error: angleBracketsError(locale) };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.updateUser({
      data: { display_name: displayName, bio: bio || null },
    });
    if (error) return { ok: false, error: t.auth.errors.genericError };
    // Best effort: without it the page still shows the new values once the token refreshes.
    await supabase.auth.refreshSession().catch(() => undefined);
  } catch {
    return { ok: false, error: t.auth.errors.networkError };
  }

  revalidatePath("/learn/settings");
  return { ok: true };
}
