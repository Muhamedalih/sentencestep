import type { SavedCard } from "@/lib/cards/queries";
import { shelfKey, type ShelfLesson, type ShelfWord } from "@/lib/cards/shelves";
import { getLessonSummaries } from "@/lib/content";
import type { SupportLocale } from "@/lib/i18n/locales";

/** Saved cards as the page shows them; `now` decides which wait for review. */
export function toShelfWords(cards: readonly SavedCard[], now: number): ShelfWord[] {
  return cards.map((card) => ({
    word: card.word,
    meaning: card.meaning,
    mode: card.mode,
    lessonId: card.lessonId,
    lessonTitle: card.lessonTitle,
    sentenceId: card.sentenceId,
    sentenceEn: card.sentenceEn,
    wordIndex: card.wordIndex,
    isDue: card.nextReviewAt !== null && new Date(card.nextReviewAt).getTime() <= now,
  }));
}

/**
 * The titles and pictures of the lessons the words came from, by `shelfKey`, read from the catalogue
 * the library pages already share (no extra read per learner). A lesson that is no longer published is
 * left out: its words are still shown, with the title saved beside them. A German story (id
 * "de-<english id>") is not in the English catalogue; it wears its English twin's drawing.
 */
export async function loadShelfLessons(
  words: readonly ShelfWord[],
  locale: SupportLocale | null,
): Promise<Record<string, ShelfLesson>> {
  const modes = [...new Set(words.map((word) => word.mode))];
  const catalogues = await Promise.all(
    modes.map(async (mode) => {
      const units = await getLessonSummaries(mode, locale ?? undefined).catch((error: unknown) => {
        console.error("[saves] reading the lesson catalogue failed", error);
        return [];
      });
      return [mode, new Map(units.map((unit) => [unit.id, unit] as const))] as const;
    }),
  );
  const byMode = new Map(catalogues);
  const lessons: Record<string, ShelfLesson> = {};
  for (const word of words) {
    const key = shelfKey(word.mode, word.lessonId);
    if (key in lessons) continue;
    const german = word.lessonId.startsWith("de-");
    const unit = byMode.get(word.mode)?.get(word.lessonId.replace(/^de-/, ""));
    if (!unit) continue;
    lessons[key] = {
      title: german ? word.lessonTitle : unit.title,
      supportTitle: unit.supportTitle ?? null,
      level: unit.level,
      illustrationUrl: unit.illustrationUrl ?? null,
      coverTitle: unit.title,
    };
  }
  return lessons;
}
