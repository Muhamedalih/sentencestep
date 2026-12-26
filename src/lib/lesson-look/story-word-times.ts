import type { PackedWordTimes } from "./word-times";

/**
 * The measured times of these sentences' words (server only: the whole file is every story's). Loaded on the first
 * story opened by someone who has the look.
 */
export async function storyWordTimes(
  sentenceIds: readonly string[],
): Promise<Record<string, PackedWordTimes>> {
  const { default: all } = await import("@/data/story-word-times.json");
  const times = all as Record<string, PackedWordTimes>;
  return Object.fromEntries(
    sentenceIds.flatMap((id) => (times[id] ? [[id, times[id]] as const] : [])),
  );
}
