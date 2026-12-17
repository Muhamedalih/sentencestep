import { seededShuffle } from "@/lib/word-ladder/random";

/**
 * The meanings in an order where no meaning sits beside its own word (a row that already matched
 * would give the answer away). Seeded, so a look back at the screen shows the same board.
 */
export function shuffledMeanings<T extends { id: string }>(words: readonly T[], seed: string): T[] {
  if (words.length < 2) return [...words];
  for (let attempt = 0; attempt < 12; attempt++) {
    const order = seededShuffle(words, `${seed}:match:${attempt}`);
    if (order.every((word, index) => word.id !== words[index]!.id)) return order;
  }
  return [...words.slice(1), words[0]!];
}
