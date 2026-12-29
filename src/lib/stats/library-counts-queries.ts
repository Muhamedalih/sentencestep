import { unstable_cache } from "next/cache";

import { SERIES_PASSAGE_IDS } from "@/lib/passages/series";
import { buildLibraryTotals } from "@/lib/stats/library-counts";
import type { LibraryTotals } from "@/lib/stats/library-counts";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/** Read with the service role (only totals leave this function) and kept for an hour. A failed read throws, so it is never kept. */
const readLibraryTotals = unstable_cache(
  async (): Promise<LibraryTotals> => {
    const supabase = createServiceRoleClient();
    const [lessons, words, texts] = await Promise.all([
      supabase.from("lessons").select("id, is_free, mode").eq("status", "published"),
      supabase.from("word_groups").select("id, is_free").eq("status", "published"),
      supabase.from("passages").select("id, is_free").eq("status", "published"),
    ]);
    const error = lessons.error ?? words.error ?? texts.error;
    if (error) throw error;
    return buildLibraryTotals({
      lessons: lessons.data ?? [],
      words: words.data ?? [],
      texts: texts.data ?? [],
      episodeIds: SERIES_PASSAGE_IDS,
    });
  },
  ["library-totals-v2"],
  { revalidate: 3600 },
);

/** How much the library holds, for the subscribe pop-up and the page after paying; null when it cannot be counted (they then say it in words). */
export async function getLibraryTotals(): Promise<LibraryTotals | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    return await readLibraryTotals();
  } catch (error) {
    console.error("[library-counts] could not count the library", error);
    return null;
  }
}
