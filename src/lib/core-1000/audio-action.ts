"use server";

import { CORE_SET_SIZE, CORE_WORDS } from "@/lib/core-1000/model";
import { lookupTopicWordClips } from "@/lib/voice/topic-word-clips";

/**
 * The ready clips (the woman's voice when there is one) of a few «الأساس» words, for the sheet before a set: id -> url.
 * Cache-only (one small read, nothing generated) and only for words of the list, at most a set's worth.
 * The words themselves are not gated: the list is on the path for everyone it is open to.
 */
export async function loadCoreWordClipsAction(ids: string[]): Promise<Record<string, string>> {
  if (!Array.isArray(ids)) return {};
  const wanted = new Set(ids.filter((id) => typeof id === "string").slice(0, CORE_SET_SIZE));
  const words = CORE_WORDS.filter((word) => wanted.has(word.id));
  if (words.length === 0) return {};
  try {
    const clips = await lookupTopicWordClips(
      words.map((word) => ({ word: word.word, groupId: null })),
    );
    return Object.fromEntries(
      words.flatMap((word, index) => (clips[index] ? [[word.id, clips[index]]] : [])),
    );
  } catch (error) {
    console.error("[core1000] reading a set's clips failed", error);
    return {};
  }
}
