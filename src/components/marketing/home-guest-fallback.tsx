"use client";

import { useEffect, useRef } from "react";

import { useLocale } from "@/components/providers/locale-provider";
import { useProgress } from "@/hooks/use-progress";
import { hasSupabaseAuthCookieClient } from "@/lib/supabase/has-session-cookie-client";

/**
 * The homepage has no content of its own any more (see HomePageContent), so a
 * visitor the "get started" steps would not cover must not be left on an empty
 * page. Two such visitors reach here:
 *
 * - a signed-in learner whose request was not redirected on the server (the
 *   static page served from a cache, or a soft navigation), and
 * - a guest who already did lessons but never picked a level (the level step
 *   only asks a guest with no completions).
 *
 * Both go to /learn. A guest with a level is already sent there before the page
 * parses (RETURNING_GUEST_REDIRECT_SCRIPT). The guest check runs once, on the
 * first load of their progress, so picking a level in the steps (which writes
 * the level) never triggers it.
 */
export function HomeGuestFallback() {
  const { locale } = useLocale();
  const { isLoaded, completions } = useProgress();
  const decided = useRef(false);

  useEffect(() => {
    if (decided.current) return;
    if (hasSupabaseAuthCookieClient()) {
      decided.current = true;
      window.location.replace("/learn");
      return;
    }
    if (!isLoaded) return;
    decided.current = true;
    if (locale && completions.length > 0) window.location.replace("/learn");
  }, [isLoaded, locale, completions.length]);

  return null;
}
