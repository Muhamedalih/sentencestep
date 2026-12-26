"use server";

import { lookupTopicWordClips } from "@/lib/voice/topic-word-clips";
import { getPartWords } from "@/lib/word-lists";
import { PART_SIZE } from "@/lib/word-ladder/parts";

export interface PartWord {
  id: string;
  word: string;
  /** The word's ready clip, its topic's voice first, or null (it is then silent). */
  audioUrl: string | null;
}

/**
 * The words of one part of a topic, for the sheet the phone's words path opens before a round
 * (permission wordsPathV2). Read under the viewer's own access, so a locked topic gives none, and only
 * ready clips are looked up: nothing is generated here. At most a part's worth of ids is accepted.
 */
export async function loadPartWordsAction(groupId: string, ids: string[]): Promise<PartWord[]> {
  if (typeof groupId !== "string" || !Array.isArray(ids)) return [];
  const wanted = ids.filter((id) => typeof id === "string").slice(0, PART_SIZE);
  if (!groupId || wanted.length === 0) return [];
  try {
    const words = await getPartWords(groupId, wanted);
    const clips = await lookupTopicWordClips(
      words.map((one) => ({ word: one.word, groupId })),
    ).catch((error: unknown) => {
      console.error("[words-path] reading a part's clips failed", error);
      return [];
    });
    return words.map((one, index) => ({ ...one, audioUrl: clips[index] ?? null }));
  } catch (error) {
    console.error("[words-path] reading a part's words failed", error);
    return [];
  }
}
