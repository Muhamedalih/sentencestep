import { cache } from "react";

import type { GermanTopic } from "@/lib/core-1000/german-road";
import { getContentTranslations } from "@/lib/i18n/content-translations";
import type { SupportLocale } from "@/lib/i18n/locales";
import { getEffectiveFeatures } from "@/lib/features/queries";
import { getLearnLanguage } from "@/lib/learn-language-server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import { getDraftWordGroupSummaries } from "@/lib/word-lists";
import { termOf } from "@/lib/word-ladder/options";

/** German with the English look (permission germanSame): only while the learner has German chosen. */
export const hasGermanSame = cache(async (): Promise<boolean> => {
  try {
    if ((await getLearnLanguage()) !== "de") return false;
    return (await getEffectiveFeatures()).rollouts.germanSame;
  } catch {
    return false;
  }
});

/** PostgREST answers at most this many rows to a request, and says nothing when it cuts. */
const PAGE = 1000;

async function readWords() {
  const supabase = createServiceRoleClient();
  const rows: { id: string; group_id: string; target_word: string; hint_ar: string | null }[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from("vocabulary_words")
      .select("id, group_id, target_word, hint_ar")
      .like("group_id", "de-%")
      .order("group_id")
      .order("order_index")
      .order("id")
      .range(from, from + PAGE - 1);
    if (error) throw error;
    rows.push(...data);
    if (data.length < PAGE) return rows;
  }
}

/**
 * The German topics with their words for the road: the word and its short meaning only, as the English
 * road shows every learner (never the sentences a Premium topic holds). A failed read gives none.
 */
export const loadGermanTopics = cache(
  async (locale: SupportLocale | null): Promise<GermanTopic[]> => {
    try {
      const [groups, words] = await Promise.all([
        getDraftWordGroupSummaries(locale ?? undefined, "de"),
        readWords(),
      ]);
      const translated =
        locale && locale !== "ar"
          ? await getContentTranslations(
              "vocabulary_word",
              words.map((word) => word.id),
              locale,
            )
          : null;
      const byGroup = new Map<string, GermanTopic["words"][number][]>();
      for (const row of words) {
        const own = translated?.get(`${row.id}:hint`);
        const list = byGroup.get(row.group_id) ?? [];
        list.push({
          id: row.id,
          word: row.target_word,
          meaning: termOf(typeof own === "string" && own ? own : (row.hint_ar ?? "")),
        });
        byGroup.set(row.group_id, list);
      }
      return groups.map((group) => ({
        id: group.id,
        title: group.title,
        titleAr: group.titleAr,
        level: group.level,
        order: group.order,
        isFree: group.isFree,
        coverUrl: group.coverUrl ?? null,
        words: byGroup.get(group.id) ?? [],
      }));
    } catch (error) {
      console.error("[german-road] reading the topics failed", error);
      return [];
    }
  },
);
