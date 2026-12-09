import "server-only";

import { SERIES_WORD_MEANINGS } from "@/data/passages/series-word-meanings";
import type { SupportLocale } from "@/lib/i18n/locales";
import type { Scene } from "@/lib/today/scene";

const COLUMN: Record<SupportLocale, 0 | 1 | 2> = { ar: 0, es: 1, tr: 2 };

/**
 * Each typed line's words with their meaning in the learner's language (permission sceneScript): line id
 * -> word (lowercase, bare) -> meaning. Empty for a learner with no support language, or for a line
 * whose words were never written (any passage outside the series).
 */
export function sceneWordMeanings(
  scene: Scene,
  locale: SupportLocale | null,
): Record<string, Record<string, string>> {
  if (!locale) return {};
  const column = COLUMN[locale];
  const result: Record<string, Record<string, string>> = {};
  for (const step of scene.steps) {
    const words = SERIES_WORD_MEANINGS[step.line.en];
    if (!words) continue;
    result[step.line.id] = Object.fromEntries(
      Object.entries(words).map(([word, meanings]) => [word, meanings[column]]),
    );
  }
  return result;
}
