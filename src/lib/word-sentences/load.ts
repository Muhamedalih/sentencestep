import corrected from "@/data/word-sentences/corrected.json";
import { getEffectiveFeatures } from "@/lib/features/queries";
import type { SupportLocale } from "@/lib/i18n/locales";
import type { LadderWord } from "@/lib/word-ladder/types";

import { withSentence } from "./model";

/** One language is read at a time: each file holds every sentence of the section. */
const MEANINGS: Record<SupportLocale, () => Promise<{ default: Record<string, string> }>> = {
  ar: () => import("@/data/word-sentences/ar.json"),
  es: () => import("@/data/word-sentences/es.json"),
  tr: () => import("@/data/word-sentences/tr.json"),
};

/** A round's words with their sentences spoken and translated, for those the permission wordSentences is open to. */
export async function addSentences(
  words: LadderWord[],
  locale: SupportLocale | null,
): Promise<LadderWord[]> {
  const storage = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!storage || !(await getEffectiveFeatures()).rollouts.wordSentences) return words;
  const { default: meanings } = await MEANINGS[locale ?? "ar"]();
  const book = { meanings, shown: locale !== null, corrected, storage };
  return words.map((word) => withSentence(word, book));
}
