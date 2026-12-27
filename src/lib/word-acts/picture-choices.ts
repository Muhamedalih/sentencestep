import type { Pic } from "@/data/word-acts/kit";
import { CORE_WORDS } from "@/lib/core-1000/model";
import { confusableWith } from "@/lib/core-1000/confusable";
import { seededShuffle } from "@/lib/word-ladder/random";
import type { LadderWord } from "@/lib/word-ladder/types";

export interface PictureChoice {
  word: LadderWord;
  pic: Pic;
}

/**
 * «Which picture shows the word?»: the word's own picture and three of the round's other words', in a
 * seeded order; null when there are not enough. A word whose meaning could pass for this one's (see
 * confusable.ts), or that has the same meaning, is never offered.
 */
export function pictureChoices(
  word: LadderWord,
  words: readonly LadderWord[],
  picOf: (id: string) => Pic | null,
  seed: string,
  size = 4,
): PictureChoice[] | null {
  const own = picOf(word.id);
  if (!own) return null;
  const stage = CORE_WORDS.find((entry) => entry.id === word.id)?.stage ?? 0;
  const alike = confusableWith(word.word, stage);
  const others = seededShuffle(words, `${seed}:pictures`).flatMap((other) => {
    if (other.id === word.id || other.term === word.term || alike.has(other.word)) return [];
    const pic = picOf(other.id);
    return pic ? [{ word: other, pic }] : [];
  });
  if (others.length < size - 1) return null;
  return seededShuffle([{ word, pic: own }, ...others.slice(0, size - 1)], `${seed}:places`);
}
