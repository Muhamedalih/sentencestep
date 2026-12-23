import { CORE_NEXT_ARABIC } from "@/data/word-lists/core-next-arabic";
import { CORE, LONG_ROAD, SHORT_ROAD, type CoreWord } from "@/lib/core-1000/model";

/**
 * Word id -> Arabic meaning for the words of stages 11 to 30. In a file of its own so that a page reads it
 * only when it shows one of them (use-core-meanings.ts); the server takes it as it is.
 */
export const NEXT_MEANINGS: Readonly<Record<string, string>> = Object.fromEntries(
  CORE_NEXT_ARABIC.flatMap((line) => line.split("|")).map((meaning, index) => [
    LONG_ROAD.words[SHORT_ROAD.words.length + index]!.id,
    meaning,
  ]),
);

/** The words of any stage with their Arabic. */
export const stageWords = (stage: number): CoreWord[] =>
  CORE[stage - 1]!.words.map((word) => ({ ...word, ar: NEXT_MEANINGS[word.id] ?? word.ar }));
