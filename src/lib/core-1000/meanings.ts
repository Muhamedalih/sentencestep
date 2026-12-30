import { unstable_cache } from "next/cache";

import { CORE_WORDS } from "@/lib/core-1000/model";
import { getContentTranslations } from "@/lib/i18n/content-translations";
import type { SupportLocale } from "@/lib/i18n/locales";
import { termOf } from "@/lib/word-ladder/options";

/**
 * The meanings of the «الأساس» words in a language other than Arabic (the list in the code holds the
 * Arabic): word id -> meaning, from the approved translations of the words. The same for everyone, so it
 * is kept for an hour; an empty answer is a failed read and is not kept. `last`: the road's last stage.
 */
export const readCoreMeanings = unstable_cache(
  async (locale: SupportLocale, last: number): Promise<Record<string, string>> => {
    const hints = await getContentTranslations(
      "vocabulary_word",
      // No stage left the ten of the short road, so its written number tells which side of the end it is on.
      CORE_WORDS.filter((word) => word.home <= last).map((word) => word.id),
      locale,
    );
    const meanings: Record<string, string> = {};
    for (const [key, value] of hints) {
      const [id, field] = key.split(":");
      const meaning = field === "hint" && typeof value === "string" ? termOf(value) : "";
      if (id && meaning) meanings[id] = meaning;
    }
    if (Object.keys(meanings).length === 0) throw new Error(`no core meanings in ${locale}`);
    return meanings;
  },
  ["core-1000-meanings"],
  { revalidate: 3600 },
);
