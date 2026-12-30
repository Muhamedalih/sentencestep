import { CORE_NEXT_ARABIC } from "@/data/word-lists/core-next-arabic";
import { CORE_NEXT_MAP } from "@/data/word-lists/core-next-map";
import { coreWordId, type CoreStage, type CoreWord } from "@/lib/core-1000/model";

/** The words in the order they were written, which the Arabic follows (the road has another: road-order.ts). */
const WRITTEN = CORE_NEXT_MAP.flatMap((stage) =>
  stage.parts.flatMap((part) => part.words.map(([word]) => coreWordId(word))),
);

/**
 * Word id -> Arabic meaning for the words of stages 11 to 30. In a file of its own so that a page reads it
 * only when it shows one of them (use-core-meanings.ts); the server takes it as it is.
 */
export const NEXT_MEANINGS: Readonly<Record<string, string>> = Object.fromEntries(
  CORE_NEXT_ARABIC.flatMap((line) => line.split("|")).map((meaning, index) => [
    WRITTEN[index]!,
    meaning,
  ]),
);

/** The words of any stage with their Arabic. */
export const stageWords = (stage: CoreStage): CoreWord[] =>
  stage.words.map((word) => ({ ...word, ar: NEXT_MEANINGS[word.id] ?? word.ar }));
